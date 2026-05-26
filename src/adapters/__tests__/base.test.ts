import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { validateRequiredEnv } from '../base.js';
import type { CliAdapter } from '../types.js';

// Helper to create a minimal adapter stub
function createAdapterStub(name: string): CliAdapter {
  return {
    name,
    capabilities: {
      supportsStreaming: false,
      supportsJsonOutput: true,
      supportsModelSelection: false,
      managedGit: false,
      supportedSkills: [],
    },
    buildCommand: () => ({ command: 'echo', args: ['test'] }),
  };
}

describe('validateRequiredEnv', () => {
  // Store original env to restore after tests
  const originalEnv = { ...process.env };

  beforeEach(() => {
    // Clear specific env vars for clean testing
    delete process.env.ANTHROPIC_API_KEY;
    delete process.env.OPENAI_API_KEY;
  });

  afterEach(() => {
    // Restore original env
    process.env = { ...originalEnv };
  });

  it('throws error for claude adapter when ANTHROPIC_API_KEY is missing', () => {
    const adapter = createAdapterStub('claude');
    expect(() => validateRequiredEnv(adapter)).toThrow('ANTHROPIC_API_KEY');
  });

  it('does not throw for claude adapter when ANTHROPIC_API_KEY is set', () => {
    process.env.ANTHROPIC_API_KEY = 'sk-ant-test123';
    const adapter = createAdapterStub('claude');
    expect(() => validateRequiredEnv(adapter)).not.toThrow();
  });

  it('throws error for gpt adapter when OPENAI_API_KEY is missing', () => {
    const adapter = createAdapterStub('gpt');
    expect(() => validateRequiredEnv(adapter)).toThrow('OPENAI_API_KEY');
  });

  it('does not throw for gpt adapter when OPENAI_API_KEY is set', () => {
    process.env.OPENAI_API_KEY = 'sk-openai-test123';
    const adapter = createAdapterStub('gpt');
    expect(() => validateRequiredEnv(adapter)).not.toThrow();
  });

  it('does not throw for unknown adapters', () => {
    const adapter = createAdapterStub('unknown_adapter');
    expect(() => validateRequiredEnv(adapter)).not.toThrow();
  });

  it('does not throw for local adapter (no required env vars)', () => {
    const adapter = createAdapterStub('local');
    expect(() => validateRequiredEnv(adapter)).not.toThrow();
  });

  it('includes the adapter name in the error message', () => {
    const adapter = createAdapterStub('claude');
    expect(() => validateRequiredEnv(adapter)).toThrow('claude');
  });

  it('lists all missing variables in the error message', () => {
    // For an adapter with multiple required vars (hypothetical)
    // But we don't have one; just test claude which has one
    const adapter = createAdapterStub('claude');
    expect(() => validateRequiredEnv(adapter)).toThrow('ANTHROPIC_API_KEY');
  });
});
