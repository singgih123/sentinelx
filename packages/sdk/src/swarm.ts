import type { SentinelXConfig, AgentTask, AgentResult, SwarmConfig, SwarmResult } from './types';
import { SentinelXClient } from './client';

/**
 * Agent Swarm — orchestrate multiple agents for complex tasks.
 */
export class AgentSwarm {
  private client: SentinelXClient;

  constructor(config: SentinelXConfig) {
    this.client = new SentinelXClient(config);
  }

  async execute(task: string, swarmConfig: SwarmConfig): Promise<SwarmResult> {
    const start = Date.now();

    switch (swarmConfig.strategy) {
      case 'parallel':
        return this.executeParallel(task, swarmConfig);
      case 'sequential':
        return this.executeSequential(task, swarmConfig);
      case 'consensus':
        return this.executeConsensus(task, swarmConfig);
      default:
        throw new Error(`Unknown strategy: ${swarmConfig.strategy}`);
    }
  }

  private async executeParallel(task: string, config: SwarmConfig): Promise<SwarmResult> {
    const tasks: AgentTask[] = config.agents.map(agent => ({ agent, task }));
    const results = await Promise.all(tasks.map(t => this.client.runAgent(t)));
    return {
      results,
      total_tokens: results.reduce((sum, r) => sum + r.tokens_used, 0),
      total_latency_ms: Math.max(...results.map(r => r.latency_ms)),
    };
  }

  private async executeSequential(task: string, config: SwarmConfig): Promise<SwarmResult> {
    const results: AgentResult[] = [];
    let context = task;
    for (const agent of config.agents) {
      const result = await this.client.runAgent({ agent, task: context });
      results.push(result);
      context = `Previous agent (${agent}) output:\n${result.output}\n\nContinue the analysis:`;
    }
    return {
      results,
      total_tokens: results.reduce((sum, r) => sum + r.tokens_used, 0),
      total_latency_ms: results.reduce((sum, r) => sum + r.latency_ms, 0),
    };
  }

  private async executeConsensus(task: string, config: SwarmConfig): Promise<SwarmResult> {
    const parallel = await this.executeParallel(task, config);
    // Use MiMo to synthesize consensus from multiple agent outputs
    const synthesisTask: AgentTask = {
      agent: 'consensus-synthesizer',
      task: `Synthesize a consensus from these agent outputs:\n${parallel.results.map(r => `[${r.agent}]: ${r.output}`).join('\n\n')}`,
    };
    const consensus = await this.client.runAgent(synthesisTask);
    return {
      ...parallel,
      consensus: consensus.output,
      total_tokens: parallel.total_tokens + consensus.tokens_used,
    };
  }
}
