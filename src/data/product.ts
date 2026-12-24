// Single source of truth for product facts. Keep every claim on the site here (or in src/content),
// and keep it true to the app: these values come from the Ivo source (Ivo.csproj, installer/, README).

export interface FeatureItem {
  id: string;
  title: string;
  description: string;
  category: 'workspace' | 'privacy' | 'ecosystem' | 'models';
  badge?: string;
}

const REPO = 'https://github.com/mihirsh02/ivo';

export const PRODUCT_META = {
  name: 'Ivo',
  tagline: 'Your AI desk for Windows.',
  summary:
    'Chat with any AI model, let an agent work in your code, and keep your day organised. One app, one shortcut, your own keys.',
  version: '1.0.0',
  minOs: 'Windows 10 (1809 or later) or Windows 11',
  architecture: '64-bit (x64)',
  repoUrl: REPO,
  // The Releases page always exists; /releases/latest only works once a release is published.
  releasesUrl: `${REPO}/releases`,
  downloadUrl: `${REPO}/releases/latest`,
};

export const SHORTCUTS = [
  { keys: ['Ctrl', 'Shift', 'Space'], title: 'Show or hide Ivo', text: 'From anywhere, even when Ivo is in the tray.' },
  { keys: ['Ctrl', 'Alt', 'Space'], title: 'Floating companion', text: 'A small chat that floats over whatever you are doing.' },
  { keys: ['Ctrl', 'Alt', 'N'], title: 'Quick capture', text: 'One line becomes a to-do, or a reminder when it says when.' },
  { keys: ['Ctrl', 'Alt', 'S'], title: 'Text from screen', text: 'Drag over any text and Windows’ offline OCR reads it into chat.' },
] as const;

export const PROVIDERS = [
  'OpenAI', 'Anthropic', 'Gemini', 'Groq', 'Mistral', 'DeepSeek', 'xAI', 'Together AI', 'Fireworks',
  'Perplexity', 'Cerebras', 'OpenRouter', 'Vercel AI Gateway', 'Ollama', 'LM Studio', 'Claude CLI',
  'Copilot CLI', 'Gemini CLI', 'Codex', 'Aider', 'Goose', 'Cursor Agent',
] as const;

export const FEATURES: FeatureItem[] = [
  {
    id: 'chat-and-code',
    title: 'Chat and Code, side by side',
    description:
      'Switch between AI chat and a light IDE with a file explorer, tabbed editor, terminals and a VS Code-style Git panel, with a chat docked beside your files.',
    category: 'workspace',
    badge: 'Chat | Code',
  },
  {
    id: 'agents',
    title: 'Agents that ask first',
    description:
      'Open a folder and the model becomes an agent. Plan, Normal and Autopilot modes, a diff for every change, and undo. File tools can never leave the workspace.',
    category: 'workspace',
  },
  {
    id: 'model-routing',
    title: 'Every model, your keys',
    description:
      'OpenAI, Anthropic, Gemini, Groq, Mistral and more, gateways like OpenRouter, models on your PC with Ollama or LM Studio, and the AI command-line tools you already use. Auto falls back when a model fails.',
    category: 'models',
    badge: 'Bring your own keys',
  },
  {
    id: 'blub',
    title: 'Blub, your companion',
    description:
      'A mascot with a chat of her own that needs no model. She does things for you: reminders, to-dos, Spotify, calls and any setting. An optional small local model writes her replies.',
    category: 'workspace',
  },
  {
    id: 'planner',
    title: 'Planner, inbox and briefing',
    description:
      'Reminders, repeating daily tasks that report back, dev tasks for your coding agent, to-dos with one-line quick add, and a morning briefing with weather, your day and the news.',
    category: 'workspace',
  },
  {
    id: 'portal',
    title: 'Portal calls and chats',
    description:
      'Chat, voice and video calls and screen sharing with other Ivo or Portal users. Calls go straight between the two PCs, with no Ivo server in the middle.',
    category: 'privacy',
  },
  {
    id: 'lock-and-masking',
    title: 'App lock and secret masking',
    description:
      'A PIN or password lock with AES-256 encryption at rest, and recognised secrets masked before a request goes to a cloud model.',
    category: 'privacy',
    badge: 'Local-first',
  },
  {
    id: 'extend',
    title: 'MCP, skills and plugins',
    description:
      'MCP servers with the same JSON as Claude Desktop, SKILL.md skills, sub-agents, and plugins that add tools from any script. Ivo can also serve your models to other apps.',
    category: 'ecosystem',
  },
  {
    id: 'voice',
    title: 'Voice, offline',
    description:
      'Natural read-aloud voices in six languages and on-device dictation. Nothing is sent anywhere.',
    category: 'workspace',
    badge: 'On-device',
  },
];

export const ECOSYSTEM_INTEGRATIONS = [
  {
    name: 'Model providers and gateways',
    description:
      'OpenAI, Anthropic, Gemini, Groq, Mistral, DeepSeek, xAI, Together AI, Fireworks, Perplexity, Cerebras, plus OpenRouter, Vercel AI Gateway and any OpenAI-compatible server. Auto routing falls back when a model fails.',
    status: 'Available',
  },
  {
    name: 'Models on your PC',
    description: 'Ollama and LM Studio are found automatically, and a small local model can write Blub’s replies.',
    status: 'Available',
  },
  {
    name: 'AI command-line tools',
    description:
      'Claude CLI, Copilot CLI, Gemini CLI, Docker’s Gordon, Codex, Qwen Code, Cursor Agent, opencode, Aider, Goose, Amp, Crush and llm, on Windows or in WSL. Each keeps its own sign-in.',
    status: 'Available',
  },
  {
    name: 'MCP servers, skills and agents',
    description:
      'Add MCP servers with the same mcpServers JSON as Claude Desktop, load SKILL.md skills, and hand work to specialist sub-agents.',
    status: 'Available',
  },
  {
    name: 'Connections',
    description:
      'GitHub, GitLab, Notion, Slack, Figma, Spotify, YouTube, Reddit and Google Tasks, using a personal token you paste in. Anything that changes something asks first.',
    status: 'Available',
  },
  {
    name: 'Plugins and the local gateway',
    description:
      'Plugins add tools from any script that reads standard input. Ivo can also act as an OpenAI-compatible server on your PC so other apps can use your models.',
    status: 'Available',
  },
];
