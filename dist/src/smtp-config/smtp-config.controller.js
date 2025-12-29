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
exports.SmtpConfigController = void 0;
const common_1 = require("@nestjs/common");
const stmp_config_dto_1 = require("./dto/stmp-config.dto");
const smtp_config_service_1 = require("./smtp-config.service");
let SmtpConfigController = class SmtpConfigController {
    smtpConfigService;
    constructor(smtpConfigService) {
        this.smtpConfigService = smtpConfigService;
    }
    async getAllSmtpConfig() {
        const smtpConfig = await this.smtpConfigService.getAllSmtpConfig();
        return {
            message: 'Smtp config fetched successfully',
            status: true,
            data: smtpConfig,
        };
    }
    async createSmtpConfig(createSmtpConfigDto) {
        const smtpConfig = await this.smtpConfigService.createSmtpConfig(createSmtpConfigDto);
        return {
            message: 'Smtp config created successfully',
            status: true,
            data: smtpConfig,
        };
    }
    async getSmtpConfigById(id) {
        const smtpConfig = await this.smtpConfigService.getSmtpConfigById(id);
        return {
            message: 'Smtp config fetched successfully',
            status: true,
            data: smtpConfig,
        };
    }
    async deleteSmtpConfig(id) {
        const smtpConfig = await this.smtpConfigService.deleteSmtpConfig(id);
        return {
            message: 'Smtp config deleted successfully',
            status: true,
            data: smtpConfig,
        };
    }
};
exports.SmtpConfigController = SmtpConfigController;
__decorate([
    (0, common_1.Get)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], SmtpConfigController.prototype, "getAllSmtpConfig", null);
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [stmp_config_dto_1.CreateSmtpConfigDto]),
    __metadata("design:returntype", Promise)
], SmtpConfigController.prototype, "createSmtpConfig", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], SmtpConfigController.prototype, "getSmtpConfigById", null);
__decorate([
    (0, common_1.Delete)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], SmtpConfigController.prototype, "deleteSmtpConfig", null);
exports.SmtpConfigController = SmtpConfigController = __decorate([
    (0, common_1.Controller)('smtp-config'),
    __metadata("design:paramtypes", [smtp_config_service_1.SmtpConfigService])
], SmtpConfigController);
//# sourceMappingURL=smtp-config.controller.js.map