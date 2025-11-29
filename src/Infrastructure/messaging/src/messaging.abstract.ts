export abstract class MessagingClient{
    abstract publishEvent(topic: string, event: object): Promise<void>;
}