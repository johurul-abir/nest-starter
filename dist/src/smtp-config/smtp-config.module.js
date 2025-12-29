"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SmtpConfigModule = void 0;
const common_1 = require("@nestjs/common");
const smtp_config_controller_1 = require("./smtp-config.controller");
const smtp_config_service_1 = require("./smtp-config.service");
let SmtpConfigModule = class SmtpConfigModule {
};
exports.SmtpConfigModule = SmtpConfigModule;
exports.SmtpConfigModule = SmtpConfigModule = __decorate([
    (0, common_1.Module)({
        controllers: [smtp_config_controller_1.SmtpConfigController],
        providers: [smtp_config_service_1.SmtpConfigService]
    })
], SmtpConfigModule);
//# sourceMappingURL=smtp-config.module.js.map