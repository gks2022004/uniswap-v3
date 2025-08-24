// Deploy WETH9 using artifact JSON from @uniswap/v2-periphery/build/WETH9.json
const hre = require("hardhat");
const { ethers } = hre;

const wethArtifact = require("@uniswap/v2-periphery/build/WETH9.json");

async function main() {
  const [deployer] = await ethers.getSigners();
  const { abi, bytecode, evm } = wethArtifact;

  // Some builds place bytecode under evm.bytecode.object
  const code = bytecode || (evm && evm.bytecode && evm.bytecode.object) || "";
  if (!abi || !code || code.length < 2) throw new Error("WETH9 artifact missing abi/bytecode");

  console.log("Deployer:", deployer.address);
  const Factory = new ethers.ContractFactory(abi, code, deployer);
  const weth = await Factory.deploy();

  if (typeof weth.waitForDeployment === "function") {
    await weth.waitForDeployment();
  } else if (typeof weth.deployed === "function") {
    await weth.deployed();
  }

  const address = typeof weth.getAddress === "function" ? await weth.getAddress() : weth.address;
  const tx = typeof weth.deploymentTransaction === "function" ? weth.deploymentTransaction() : weth.deployTransaction;
  console.log("WETH9 deployed at:", address);
  if (tx) console.log("Deployment tx:", tx.hash);
}

main().catch((e) => { console.error(e); process.exit(1); });
