import path from "node:path";
import { Injectable, OnModuleDestroy } from "@nestjs/common";
import { PrismaLibSql } from "@prisma/adapter-libsql";
import { PrismaClient } from "./generated/prisma/client.js";

function resolveDatabaseUrl(rawUrl: string): string {
  if (rawUrl.startsWith("file:")) {
    const filePart = rawUrl.slice("file:".length);
    if (!path.isAbsolute(filePart)) {
      const backendRoot = path.resolve(import.meta.dirname, "..");
      const absPath = path.resolve(backendRoot, filePart);
      return `file:${absPath.replace(/\\/g, "/")}`;
    }
  }
  return rawUrl;
}

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleDestroy {
  constructor() {
    const rawUrl = process.env.DATABASE_URL ?? "file:./dev.db";
    const adapter = new PrismaLibSql({
      url: resolveDatabaseUrl(rawUrl),
    });
    super({ adapter });
  }

  async onModuleDestroy(): Promise<void> {
    await this.$disconnect();
  }
}
