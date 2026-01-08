import { SetMetadata } from '@nestjs/common';
import { Role } from '@prisma/client';

export const ROLES_KEY = 'roles';
export const AdminOnly = () => SetMetadata(ROLES_KEY, [Role.admin]);
export const ManagerOnly = () => SetMetadata(ROLES_KEY, [Role.manager]);
