import { Module } from "@nestjs/common";
import { RabbitMQClientService } from "./messaging.rabbitmq";

@Module({
    providers: [RabbitMQClientService],
    exports: [RabbitMQClientService],
})
export class MessagingModule {}
