import type { ChatMessage } from '../types';

export interface AIProvider { complete(messages: ChatMessage[]): Promise<string>; }
class MockProvider implements AIProvider { async complete(messages: ChatMessage[]) { const prompt = messages.at(-1)?.content || ''; await new Promise((resolve) => setTimeout(resolve, 600)); return `### Automation plan\n\nI analyzed: **${prompt}**\n\n- Prioritize the highest-friction workflow.\n- Create a measurable trigger and owner.\n- Review results in Analytics after 7 days.\n\n\`\`\`ts\nconst nextStep = 'Launch workflow experiment';\n\`\`\``; } }
export const aiProvider: AIProvider = new MockProvider();
