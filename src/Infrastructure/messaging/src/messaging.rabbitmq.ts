import { MessagingClient } from "./messaging.abstract";

export class RabbitMQClientService extends MessagingClient{
    publishEvent(topic: string, event: object): Promise<void> {
        throw new Error("Method not implemented.");
    }
}