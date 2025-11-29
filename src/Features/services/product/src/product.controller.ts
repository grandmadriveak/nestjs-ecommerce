import { Controller, Get } from "@nestjs/common";

@Controller('product')
export class ProductController {
    @Get()
    get1(): string {
        return "Test successful";
    }
}
