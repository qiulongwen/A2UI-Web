import {
  AgentToRendererMessageSchema,
  type AgentToRendererMessage,
  type RendererToAgentMessage,
} from '@a2ui/web_core/v1_0';

/** App envelope around one renderer-to-agent wire message. Not an A2UI message itself. */
export interface SendToAgentRequest {
  message: RendererToAgentMessage;
  metadata?: Readonly<Record<string, unknown>>;
}

/** Messages parsed from an agent HTTP body. Empty when the demo stub handles the call. */
export interface SendToAgentResponse {
  messages: readonly AgentToRendererMessage[];
}

export interface SendToAgentOptions {
  /** When omitted, the call is stubbed and nothing is sent on the network. */
  endpoint?: string;
  fetchImpl?: typeof fetch;
}

/**
 * Deliver one renderer message to an agent.
 *
 * Pass `endpoint` to POST `{ message, metadata? }` and parse a v1.0 JSON
 * message or an array of them. The demo omits `endpoint`, so the action stays local.
 */
export async function sendToAgent(
  request: SendToAgentRequest,
  options: SendToAgentOptions = {},
): Promise<SendToAgentResponse> {
  if (options.endpoint === undefined) {
    return { messages: [] };
  }

  const doFetch = options.fetchImpl ?? fetch;
  const response = await doFetch(options.endpoint, {
    method: 'POST',
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(request),
  });
  if (!response.ok) {
    return { messages: [] };
  }

  const body = (await response.text()).trim();
  if (!body) {
    return { messages: [] };
  }
  return { messages: parseAgentMessages(body) };
}

function parseAgentMessages(body: string): AgentToRendererMessage[] {
  const parsed: unknown = JSON.parse(body);
  const items: unknown[] = Array.isArray(parsed) ? parsed : [parsed];
  const messages: AgentToRendererMessage[] = [];
  for (const item of items) {
    const result = AgentToRendererMessageSchema.safeParse(item);
    if (result.success) {
      messages.push(result.data);
    }
  }
  return messages;
}
