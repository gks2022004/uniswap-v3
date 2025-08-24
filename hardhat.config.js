require("dotenv").config();
require("@nomicfoundation/hardhat-toolbox");

/** @type import('hardhat/config').HardhatUserConfig */
module.exports = {
  solidity: {
    compilers: [
      { version: "0.8.24" },
      { version: "0.4.18" }, // for canonical WETH9
    ],
  },
  networks: {
    // Configure Sepolia testnet via env vars:
    // - SEPOLIA_RPC_URL: e.g. from Infura, Alchemy, or other provider
    // - PRIVATE_KEY: your deployer account private key (0x-prefixed)
    sepolia: {
      url: process.env.SEPOLIA_RPC_URL || "",
      accounts: process.env.PRIVATE_KEY ? [process.env.PRIVATE_KEY] : [],
    },
  },
};
