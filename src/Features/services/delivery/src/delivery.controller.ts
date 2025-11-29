import { Controller, Get } from "@nestjs/common";

@Controller("delivery")
export class DeliveryController {
    @Get()
    get1(): string {
        return "Test successful";
    }
}
