import { StellarWalletsKit } from "@creit.tech/stellar-wallets-kit";
import { env } from "./env";

export interface NetworkDetails {
  network: string;
  networkUrl: string;
  networkPassphrase: string;
}

export type NetworkType = "TESTNET" | "FUTURENET" | "MAINNET";

const NETWORK_CONFIGS: Record<NetworkType, NetworkDetails> = {
  TESTNET: {
    network: "TESTNET",
    networkUrl: "https://horizon-testnet.stellar.org",
    networkPassphrase: "Test SDF Network ; September 2015",
  },
  FUTURENET: {
    network: "FUTURENET",
    networkUrl: "https://horizon-futurenet.stellar.org",
    networkPassphrase: "Test SDF Future Network ; October 2022",
  },
  MAINNET: {
    network: "MAINNET",
    networkUrl: "https://horizon.stellar.org",
    networkPassphrase: "Public Global Stellar Network ; September 2015",
  },
};

export const getNetworkConfig = (network?: NetworkType): NetworkDetails => {
  const net = (network || env.network) as NetworkType;
  if (net === "MAINNET") {
    return NETWORK_CONFIGS.MAINNET;
  }
  if (net === "FUTURENET") {
    return NETWORK_CONFIGS.FUTURENET;
  }
  return NETWORK_CONFIGS.TESTNET;
};

export const isMainnet = (): boolean => env.network === "MAINNET";

export const TESTNET_DETAILS = {
  network: env.network,
  networkUrl: env.horizonUrl,
  networkPassphrase: env.networkPassphrase,
};

/**
 * Returns the Stellar Expert explorer URL for a transaction based on the current network
 * @param hash - Transaction hash
 * @param network - Network type (TESTNET, FUTURENET, MAINNET). Defaults to env.network
 * @returns Full URL to the explorer
 */
export const getExplorerTxUrl = (
  hash: string,
  network: string = env.network,
): string => {
  const baseUrl = "https://stellar.expert/explorer";
  
  switch (network.toUpperCase()) {
    case "TESTNET":
      return `${baseUrl}/testnet/tx/${hash}`;
    case "FUTURENET":
      return `${baseUrl}/futurenet/tx/${hash}`;
    case "MAINNET":
    case "PUBLIC":
      return `${baseUrl}/public/tx/${hash}`;
    default:
      return `${baseUrl}/testnet/tx/${hash}`;
  }
};

export const signTx = async (
  xdr: string,
  publicKey: string,
  kit: StellarWalletsKit,
) => {
  const { signedTxXdr } = await kit.signTransaction(xdr, {
    address: publicKey,
  });
  return signedTxXdr;
};
