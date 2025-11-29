import { Module } from "@nestjs/common";
import { RedisCacheService } from "./cache.redis";

@Module({
    providers: [RedisCacheService],
    exports: [RedisCacheService],
})
export class CacheModule {}
