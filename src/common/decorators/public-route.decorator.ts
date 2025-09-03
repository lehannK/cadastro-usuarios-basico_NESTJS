import { SetMetadata } from '@nestjs/common';

/** @description Decorator para marcar uma rota como pública */

export const IS_PUBLIC_KEY = 'isPublic';
export const Public = () => SetMetadata(IS_PUBLIC_KEY, true);
