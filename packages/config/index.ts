export const SUPPORTED_CHAINS = ['ethereum', 'base', 'solana', 'arbitrum', 'bsc'] as const;
export type Chain = typeof SUPPORTED_CHAINS[number];

export const CHAIN_CONFIG: Record<Chain, { name: string; chainId: number; explorer: string }> = {
  ethereum: { name: 'Ethereum', chainId: 1, explorer: 'https://etherscan.io' },
  base: { name: 'Base', chainId: 8453, explorer: 'https://basescan.org' },
  solana: { name: 'Solana', chainId: 0, explorer: 'https://solscan.io' },
  arbitrum: { name: 'Arbitrum', chainId: 42161, explorer: 'https://arbiscan.io' },
  bsc: { name: 'BSC', chainId: 56, explorer: 'https://bscscan.com' },
};

export const MIMO_CONFIG = {
  endpoint: 'https://api.xiaomimimo.com/v1',
  model: 'mimo-v2.5-pro',
  fallback: 'mimo-v2.5-lite',
  maxTokens: 4096,
  temperature: 0.3,
};
