// Deploy Uniswap V3 Factory using artifact from @uniswap/v3-core
const hre = require("hardhat");
const { ethers } = hre;

const factoryArtifact = require("@uniswap/v3-core/artifacts/contracts/UniswapV3Factory.sol/UniswapV3Factory.json");

async function main() {
  const [deployer] = await ethers.getSigners();
  const { abi, bytecode } = factoryArtifact;
  if (!abi || !bytecode) throw new Error("UniswapV3Factory artifact missing abi/bytecode");

  console.log("Deployer:", deployer.address);
  const Factory = new ethers.ContractFactory(abi, bytecode, deployer);
  const factory = await Factory.deploy();

  if (typeof factory.waitForDeployment === "function") {
    await factory.waitForDeployment();
  } else if (typeof factory.deployed === "function") {
    await factory.deployed();
  }

  const address = typeof factory.getAddress === "function" ? await factory.getAddress() : factory.address;
  const tx = typeof factory.deploymentTransaction === "function" ? factory.deploymentTransaction() : factory.deployTransaction;
  console.log("UniswapV3Factory deployed at:", address);
  if (tx) console.log("Deployment tx:", tx.hash);
}

main().catch((e) => { console.error(e); process.exit(1); });
