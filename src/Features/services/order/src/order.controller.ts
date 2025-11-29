import { Controller, Get } from "@nestjs/common";

@Controller('order')
export class OrderController {
    @Get()
    get1(): string {
        return "Test successful";
    }
}
