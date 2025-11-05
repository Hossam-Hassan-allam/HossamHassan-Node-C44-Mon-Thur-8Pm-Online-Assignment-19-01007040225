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
exports.userparentschama = exports.user = void 0;
const mongoose_1 = require("@nestjs/mongoose");
let user = class user {
    fname;
    lname;
    age;
    email;
    password;
    isVerified;
};
exports.user = user;
__decorate([
    (0, mongoose_1.Prop)({ type: String }),
    __metadata("design:type", String)
], user.prototype, "fname", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: String }),
    __metadata("design:type", String)
], user.prototype, "lname", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Number }),
    __metadata("design:type", Number)
], user.prototype, "age", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: String }),
    __metadata("design:type", String)
], user.prototype, "email", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: String }),
    __metadata("design:type", String)
], user.prototype, "password", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Boolean, default: false }),
    __metadata("design:type", Boolean)
], user.prototype, "isVerified", void 0);
exports.user = user = __decorate([
    (0, mongoose_1.Schema)({ timestamps: true, virtuals: true, discriminatorKey: 'role' })
], user);
exports.userparentschama = mongoose_1.SchemaFactory.createForClass(user);
exports.userparentschama.virtual('fullname', function () {
    return this.fname + ' ' + this.lname;
});
//# sourceMappingURL=user.schama.js.map