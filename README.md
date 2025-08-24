## Uniswap V3 addresses toolkit (Sepolia)

This repo provides simple Hardhat scripts to deploy and retrieve addresses for:

- Uniswap V3 Factory
- WETH9
- Uniswap V3 SwapRouter

It uses the official Uniswap packages and their compiled artifacts in `node_modules`.

### Prerequisites

- Node.js LTS
- An RPC endpoint for Sepolia (Infura/Alchemy/etc.)
- A funded Sepolia account private key

### Setup

1) Install dependencies

```powershell
npm install
```

2) Configure environment variables

Create a `.env` file in the project root (no spaces around `=` and private key must be 0x-prefixed):

```
SEPOLIA_RPC_URL=https://sepolia.infura.io/v3/YOUR_PROJECT_ID
PRIVATE_KEY=0xYOUR_PRIVATE_KEY
```

### Deploy sequence (PowerShell)

1) Deploy Uniswap V3 Factory

```powershell
npm run deploy:factory
```

Copy the printed `UniswapV3Factory` address.

2) Deploy WETH9 (from @uniswap/v2-periphery build artifact)

```powershell
npm run deploy:weth9
```

Copy the printed `WETH9` address.

3) Deploy SwapRouter

Provide the factory and WETH9 addresses via environment variables, then deploy the router:

```powershell
$env:V3_FACTORY_ADDRESS = "0xFactoryAddressFromStep1"
$env:WETH9_ADDRESS = "0xWETH9AddressFromStep2"
npm run deploy:router
```

You'll see logs similar to:

```
UniswapV3Factory deployed at: 0x...
WETH9 deployed at: 0x...
SwapRouter deployed at: 0x...
```

### Notes

- Scripts use artifacts from installed packages:
	- `@uniswap/v3-core/artifacts/contracts/UniswapV3Factory.sol/UniswapV3Factory.json`
	- `@uniswap/v2-periphery/build/WETH9.json`
	- `@uniswap/v3-periphery/artifacts/contracts/SwapRouter.sol/SwapRouter.json`
- Hardhat loads `.env` automatically via `dotenv` in `hardhat.config.js`.
- If you see `HH117: Empty string for network URL`, ensure `.env` has no spaces around `=` and contains valid values.

### Optional: local compilation of WETH9

The repo also includes a `contracts/WETH9.sol` compatible with Solidity `0.4.18`. You can deploy it using `scripts/deploy-weth9.js` if you prefer compiling locally instead of using the artifact.
