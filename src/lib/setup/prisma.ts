import { PrismaClient } from '@prisma/client';
import type {} from '@sapphire/pieces';
import { container } from '@skyra/http-framework';

const prisma = new PrismaClient();
container.prisma = prisma;

declare module '@sapphire/pieces' {
	interface Container {
		prisma: typeof prisma;
	}
}
