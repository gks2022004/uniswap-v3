// Deploy Uniswap V3 SwapRouter using artifact JSON from node_modules
// Requirements (env):
//  - V3_FACTORY_ADDRESS or UNISWAP_V3_FACTORY: address of UniswapV3Factory
//  - WETH9_ADDRESS or WETH_ADDRESS: address of WETH9 token on the target network

const hre = require("hardhat");
const { ethers } = hre;

// Load ABI + bytecode directly from the installed package
const routerArtifact = require("@uniswap/v3-periphery/artifacts/contracts/SwapRouter.sol/SwapRouter.json");

async function main() {
  const factoryAddress = process.env.V3_FACTORY_ADDRESS || process.env.UNISWAP_V3_FACTORY;
  const weth9Address = process.env.WETH9_ADDRESS || process.env.WETH_ADDRESS;

  if (!factoryAddress || !weth9Address) {
    throw new Error(
      "Missing required env vars. Set V3_FACTORY_ADDRESS and WETH9_ADDRESS (or UNISWAP_V3_FACTORY/WETH_ADDRESS)."
    );
  }

  const [deployer] = await ethers.getSigners();
  const network = await ethers.provider.getNetwork();

  console.log("Network:", network.name || network.chainId);
  console.log("Deployer:", deployer.address);
  console.log("Factory:", factoryAddress);
  console.log("WETH9:", weth9Address);

  const { abi, bytecode } = routerArtifact;
  if (!abi || !bytecode) {
    throw new Error("SwapRouter artifact missing ABI or bytecode. Ensure @uniswap/v3-periphery is installed.");
  }

  const RouterFactory = new ethers.ContractFactory(abi, bytecode, deployer);
  const router = await RouterFactory.deploy(factoryAddress, weth9Address);

  // Ethers v6: waitForDeployment() + getAddress(); v5 fallback supported
  if (typeof router.waitForDeployment === "function") {
    await router.waitForDeployment();
  } else if (typeof router.deployed === "function") {
    await router.deployed();
  }

  const deployedAddress = typeof router.getAddress === "function" ? await router.getAddress() : router.address;
  const deployTx = typeof router.deploymentTransaction === "function" ? router.deploymentTransaction() : router.deployTransaction;

  console.log("SwapRouter deployed at:", deployedAddress);
  if (deployTx) console.log("Deployment tx:", deployTx.hash);
}

main()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });
