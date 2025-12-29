"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SmtpConfigService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let SmtpConfigService = class SmtpConfigService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async getAllSmtpConfig() {
        try {
            const smtpConfig = await this.prisma.smtpConfig.findMany();
            return smtpConfig;
        }
        catch (error) {
            console.error(error);
            throw new common_1.BadRequestException('Failed to get smtp config');
        }
    }
    async createSmtpConfig(createSmtpConfigDto) {
        try {
            return await this.prisma.smtpConfig.create({
                data: createSmtpConfigDto,
            });
        }
        catch (error) {
            console.error(error);
            throw new common_1.BadRequestException('Failed to create smtp config');
        }
    }
    async getSmtpConfigById(id) {
        try {
            return await this.prisma.smtpConfig.findUnique({
                where: { id },
                include: {
                    user: true,
                },
            });
        }
        catch (error) {
            console.error(error);
            throw new common_1.BadRequestException('Failed to get smtp config');
        }
    }
    async deleteSmtpConfig(id) {
        try {
            return await this.prisma.smtpConfig.delete({ where: { id } });
        }
        catch (error) {
            console.error(error);
            throw new common_1.BadRequestException('Failed to delete smtp config');
        }
    }
};
exports.SmtpConfigService = SmtpConfigService;
exports.SmtpConfigService = SmtpConfigService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], SmtpConfigService);
//# sourceMappingURL=smtp-config.service.js.map