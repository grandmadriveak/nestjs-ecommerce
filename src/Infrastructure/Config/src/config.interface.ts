export interface CacheConfig {
    username: string;
    password: string;
    host: string;
    port: number;
}

export interface SwaggerConfig {
}

export interface MessageBus {
    username: string;
    password: string;
    host: string;
    port: number;
}

export interface AuthConfig {
    expireIn: number;
    access_token_secret: string;
    refresh_token_secret: string;
}

export interface ConfigData {
    env: string;
    swagger: SwaggerConfig;
    cache: CacheConfig;
    messagebus: MessageBus;
    auth: AuthConfig;
}
