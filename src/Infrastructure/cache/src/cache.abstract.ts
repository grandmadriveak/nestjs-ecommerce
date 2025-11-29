export abstract class CacheService {
    abstract add(key: string, value: string): Promise<void>;
    abstract update(key: string, value: string): Promise<void>;
    abstract remove(key: string): Promise<void>;
    abstract exist(key: string): Promise<void>;
}