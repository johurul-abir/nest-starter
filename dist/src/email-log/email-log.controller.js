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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.EmailLogController = void 0;
const common_1 = require("@nestjs/common");
const create_email_log_dto_1 = require("./dto/create-email-log.dto");
const email_log_service_1 = require("./email-log.service");
let EmailLogController = class EmailLogController {
    emailLogService;
    constructor(emailLogService) {
        this.emailLogService = emailLogService;
    }
    async create(dto) {
        const created = await this.emailLogService.create(dto);
        return {
            message: 'Email log created successfully',
            status: true,
            data: created,
        };
    }
    async getByCampaign(campaignId) {
        const emailLogs = await this.emailLogService.findByCampaign(campaignId);
        return {
            message: 'Email logs fetched successfully',
            status: true,
            data: emailLogs,
        };
    }
    async updateStatus(id, body) {
        const updated = await this.emailLogService.updateStatus(id, body.status, body.errorMessage);
        return {
            message: 'Email log updated successfully',
            status: true,
            data: updated,
        };
    }
    async delete(id) {
        const deleted = await this.emailLogService.delete(id);
        return {
            message: 'Email log deleted successfully',
            status: true,
            data: deleted,
        };
    }
};
exports.EmailLogController = EmailLogController;
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_email_log_dto_1.CreateEmailLogDto]),
    __metadata("design:returntype", Promise)
], EmailLogController.prototype, "create", null);
__decorate([
    (0, common_1.Get)('campaign/:campaignId'),
    __param(0, (0, common_1.Param)('campaignId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], EmailLogController.prototype, "getByCampaign", null);
__decorate([
    (0, common_1.Patch)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], EmailLogController.prototype, "updateStatus", null);
__decorate([
    (0, common_1.Delete)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], EmailLogController.prototype, "delete", null);
exports.EmailLogController = EmailLogController = __decorate([
    (0, common_1.Controller)('email-logs'),
    __metadata("design:paramtypes", [email_log_service_1.EmailLogService])
], EmailLogController);
//# sourceMappingURL=email-log.controller.js.map