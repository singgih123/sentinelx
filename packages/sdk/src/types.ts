export interface SentinelXConfig {
  apiKey: string;
  endpoint?: string;
  model?: string;
  chains?: string[];
  timeout?: number;
}

export interface AgentTask {
  agent: string;
  task: string;
  context?: Record<string, unknown>;
  chain?: string;
  stream?: boolean;
}

export interface AgentResult {
  agent: string;
  output: string;
  confidence: number;
  metadata: Record<string, unknown>;
  tokens_used: number;
  latency_ms: number;
}

export interface SwarmConfig {
  agents: string[];
  strategy: 'parallel' | 'sequential' | 'consensus';
  timeout_ms?: number;
  max_retries?: number;
}

export interface SwarmResult {
  results: AgentResult[];
  consensus?: string;
  total_tokens: number;
  total_latency_ms: number;
}
