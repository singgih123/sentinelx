import type { SentinelXConfig, AgentTask, AgentResult } from './types';

/**
 * SentinelX Client — interact with the agent network.
 */
export class SentinelXClient {
  private config: Required<SentinelXConfig>;

  constructor(config: SentinelXConfig) {
    this.config = {
      apiKey: config.apiKey,
      endpoint: config.endpoint ?? 'https://api.xiaomimimo.com/v1',
      model: config.model ?? 'mimo-v2.5-pro',
      chains: config.chains ?? ['ethereum', 'base', 'solana', 'arbitrum', 'bsc'],
      timeout: config.timeout ?? 30000,
    };
  }

  async runAgent(task: AgentTask): Promise<AgentResult> {
    const start = Date.now();
    const response = await fetch(`${this.config.endpoint}/chat/completions`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${this.config.apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: this.config.model,
        messages: [
          { role: 'system', content: this.getSystemPrompt(task.agent) },
          { role: 'user', content: task.task },
        ],
        temperature: 0.3,
        max_tokens: 4096,
      }),
      signal: AbortSignal.timeout(this.config.timeout),
    });

    if (!response.ok) {
      throw new Error(`SentinelX API error: ${response.status} ${response.statusText}`);
    }

    const data = await response.json() as any;
    const latency = Date.now() - start;

    return {
      agent: task.agent,
      output: data.choices[0].message.content,
      confidence: this.extractConfidence(data.choices[0].message.content),
      metadata: { chain: task.chain, model: this.config.model },
      tokens_used: data.usage?.total_tokens ?? 0,
      latency_ms: latency,
    };
  }

  async *streamAgent(task: AgentTask): AsyncGenerator<string> {
    const response = await fetch(`${this.config.endpoint}/chat/completions`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${this.config.apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: this.config.model,
        messages: [
          { role: 'system', content: this.getSystemPrompt(task.agent) },
          { role: 'user', content: task.task },
        ],
        stream: true,
      }),
    });

    const reader = response.body?.getReader();
    if (!reader) throw new Error('No response body');

    const decoder = new TextDecoder();
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      const chunk = decoder.decode(value);
      const lines = chunk.split('\n').filter(l => l.startsWith('data: '));
      for (const line of lines) {
        if (line === 'data: [DONE]') return;
        const json = JSON.parse(line.slice(6));
        const content = json.choices?.[0]?.delta?.content;
        if (content) yield content;
      }
    }
  }

  private getSystemPrompt(agent: string): string {
    const prompts: Record<string, string> = {
      'alpha-hunter': 'You are Alpha Hunter in the SentinelX network. Find high-potential tokens before they trend.',
      'risk-sentinel': 'You are Risk Sentinel. Detect threats and score risk for DeFi positions.',
      'yield-optimizer': 'You are Yield Optimizer. Find the best risk-adjusted yield opportunities.',
      'mev-guardian': 'You are MEV Guardian. Protect transactions from sandwich attacks.',
      'narrative-tracker': 'You are Narrative Tracker. Identify emerging crypto narratives.',
      'whale-stalker': 'You are Whale Stalker. Track smart money movements.',
      'portfolio-rebalancer': 'You are Portfolio Rebalancer. Optimize portfolio allocation.',
      'contract-auditor': 'You are Contract Auditor. Analyze smart contracts for security risks.',
      'liquidity-sniper': 'You are Liquidity Sniper. Detect new liquidity and execute safe entries.',
      'sentiment-oracle': 'You are Sentiment Oracle. Quantify market sentiment.',
    };
    return prompts[agent] ?? `You are a SentinelX agent: ${agent}`;
  }

  private extractConfidence(output: string): number {
    const match = output.match(/confidence[:\s]*(\d+)/i);
    return match ? parseInt(match[1]) : 75;
  }
}
