import { Reflector } from '@nestjs/core'
import { PermissionConst } from '../constants/permissions'
export const Permissions = Reflector.createDecorator<string[]>