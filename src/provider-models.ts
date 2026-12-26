// Keep these IDs in sync with the model registry used by GitClaw 1.1.4.
export const PROVIDER_MODELS: Record<string, string[]> = {
  anthropic: ['anthropic:claude-opus-4-6', 'anthropic:claude-sonnet-4-6', 'anthropic:claude-haiku-4-5'],
  openai:    ['openai:gpt-5.2'],
  google:    ['google:gemini-flash-latest'],
};

export function isSelectableModel(provider: string, model: string): boolean {
  return Object.hasOwn(PROVIDER_MODELS, provider) && PROVIDER_MODELS[provider].includes(model);
}
