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
exports.CampaignService = void 0;
const common_1 = require("@nestjs/common");
const client_1 = require("@prisma/client");
const prisma_service_1 = require("../prisma/prisma.service");
let CampaignService = class CampaignService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(createCampaignDto) {
        const { name, userId } = createCampaignDto;
        try {
            const created = await this.prisma.campaign.create({
                data: { name, userId },
            });
            return { data: created };
        }
        catch (error) {
            if (error instanceof client_1.Prisma.PrismaClientKnownRequestError &&
                error.code === 'P2002') {
                throw new common_1.BadRequestException('Campaign name already exists for this user');
            }
            throw error;
        }
    }
    async findAll(userId) {
        const campaigns = await this.prisma.campaign.findMany({
            where: { userId },
            include: { logs: true },
        });
        return { data: campaigns };
    }
    async findOne(id) {
        const campaign = await this.prisma.campaign.findUnique({
            where: { id },
            include: { logs: true },
        });
        if (!campaign)
            throw new common_1.NotFoundException(`Campaign with ID ${id} not found`);
        return { data: campaign };
    }
    async update(id, dto) {
        try {
            const updated = await this.prisma.campaign.update({
                where: { id },
                data: dto,
            });
            return { data: updated };
        }
        catch (error) {
            if (error instanceof client_1.Prisma.PrismaClientKnownRequestError &&
                error.code === 'P2025') {
                throw new common_1.NotFoundException(`Record to update not found.`);
            }
            throw error;
        }
    }
    async delete(id) {
        try {
            const deleted = await this.prisma.campaign.delete({ where: { id } });
            return { data: deleted };
        }
        catch (error) {
            if (error instanceof client_1.Prisma.PrismaClientKnownRequestError &&
                error.code === 'P2025') {
                throw new common_1.NotFoundException(`Record to delete not found.`);
            }
            throw error;
        }
    }
};
exports.CampaignService = CampaignService;
exports.CampaignService = CampaignService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], CampaignService);
//# sourceMappingURL=campaign.service.js.map