import { CacheService } from "./cache.abstract";

export class RedisCacheService extends CacheService{
    add(key: string, value: string): Promise<void> {
        throw new Error("Method not implemented.");
    }
    update(key: string, value: string): Promise<void> {
        throw new Error("Method not implemented.");
    }
    remove(key: string): Promise<void> {
        throw new Error("Method not implemented.");
    }
    exist(key: string): Promise<void> {
        throw new Error("Method not implemented.");
    }
}