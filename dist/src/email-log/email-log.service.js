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
exports.EmailLogService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let EmailLogService = class EmailLogService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    create(createEmailLogDto) {
        return this.prisma.emailLog.create({ data: createEmailLogDto });
    }
    findByCampaign(campaignId) {
        return this.prisma.emailLog.findMany({
            where: { campaignId },
        });
    }
    updateStatus(id, status, errorMessage) {
        return this.prisma.emailLog.update({
            where: { id },
            data: { status, errorMessage },
        });
    }
    delete(id) {
        return this.prisma.emailLog.delete({ where: { id } });
    }
};
exports.EmailLogService = EmailLogService;
exports.EmailLogService = EmailLogService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], EmailLogService);
//# sourceMappingURL=email-log.service.js.map