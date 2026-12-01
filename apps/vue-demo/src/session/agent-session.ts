import { renderMarkdown } from '@a2ui/markdown-it';
import {
  MessageProcessor,
  basicCatalog,
  injectBasicCatalogStyles,
  setMarkdownRenderer,
  type ActionPayload,
} from '@a2ui/web_core/v1_0';
import { sendToAgent, type SendToAgentRequest } from '../transport/send-to-agent';
import { createDemoMessages } from './fixture';

export type BasicCatalogComponent = Exclude<
  ReturnType<(typeof basicCatalog)['components']['get']>,
  undefined
>;

type Listener<T> = (value: T) => void;

export interface AgentSessionOptions {
  /** POST target. Omit it to keep `sendToAgent` stubbed. */
  endpoint?: string;
}

let runtimeReady = false;

function ensureCatalogRuntime(): void {
  if (runtimeReady || typeof document === 'undefined') {
    return;
  }
  runtimeReady = true;
  injectBasicCatalogStyles();
  setMarkdownRenderer(renderMarkdown);
}

function errorText(error: unknown): string {
  if (error instanceof Error && error.message) {
    return error.message;
  }
  return 'The A2UI message processor rejected the fixture.';
}

function toActionRequest(action: ActionPayload): SendToAgentRequest {
  const message: SendToAgentRequest['message'] = {
    version: '1.0',
    action: {
      name: action.name,
      surfaceId: action.surfaceId,
      sourceComponentId: action.sourceComponentId,
      timestamp: action.timestamp,
      context: action.context,
    },
  };
  if (typeof action.userMessage === 'string' && action.userMessage.length > 0) {
    message.action.userMessage = action.userMessage;
  }
  return { message };
}

/**
 * One A2UI session: a v1.0 MessageProcessor, the basic catalog, and the
 * outbound action path. The processor owns surface state; this class only
 * feeds it messages and forwards actions.
 */
export class AgentSession {
  readonly processor: MessageProcessor<BasicCatalogComponent>;
  private readonly endpoint: string | undefined;
  private readonly actionListeners = new Set<Listener<SendToAgentRequest>>();
  private readonly errorListeners = new Set<Listener<string>>();

  constructor(options: AgentSessionOptions = {}) {
    ensureCatalogRuntime();
    this.endpoint = options.endpoint;
    this.processor = new MessageProcessor<BasicCatalogComponent>(
      [basicCatalog],
      (action: ActionPayload) => this.dispatchAction(action),
    );
  }

  loadFixture(): void {
    try {
      this.processor.processMessages(createDemoMessages(basicCatalog.id));
    } catch (error: unknown) {
      this.emitError(errorText(error));
    }
  }

  onActionSent(listener: Listener<SendToAgentRequest>): () => void {
    this.actionListeners.add(listener);
    return () => {
      this.actionListeners.delete(listener);
    };
  }

  onError(listener: Listener<string>): () => void {
    this.errorListeners.add(listener);
    return () => {
      this.errorListeners.delete(listener);
    };
  }

  dispose(): void {
    this.actionListeners.clear();
    this.errorListeners.clear();
    this.processor.dispose();
  }

  private async dispatchAction(action: ActionPayload): Promise<void> {
    const request = toActionRequest(action);
    for (const listener of this.actionListeners) {
      listener(request);
    }
    try {
      const response = await sendToAgent(request, this.endpoint ? { endpoint: this.endpoint } : {});
      if (response.messages.length > 0) {
        await this.processor.processMessagesAsync([...response.messages]);
      }
    } catch (error: unknown) {
      this.emitError(errorText(error));
    }
  }

  private emitError(message: string): void {
    for (const listener of this.errorListeners) {
      listener(message);
    }
  }
}
