import { CanActivate, ExecutionContext, Injectable } from "@nestjs/common";
import { Reflector } from "@nestjs/core";
import { Observable } from "rxjs";
import { Roles } from "./role.decorator";

@Injectable()
export class AuthorGuard implements CanActivate {
    constructor(private reflector: Reflector) {}

    canActivate(
        context: ExecutionContext,
    ): boolean | Promise<boolean> | Observable<boolean> {
        //TODO: logic RBAC
        const roles = this.reflector.get(Roles, context.getHandler());
        if (!roles) {
            return true;
        }
        return true;
    }
}
