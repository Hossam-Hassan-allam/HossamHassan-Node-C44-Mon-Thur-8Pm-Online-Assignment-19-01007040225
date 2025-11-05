"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateOtp = void 0;
const generateOtp = () => {
    const characters = "0123456789";
    let otp = "";
    for (let i = 0; i < 6; i++) {
        const randomIndex = Math.floor(Math.random() * characters.length);
        otp += characters.charAt(randomIndex);
    }
    return otp;
};
exports.generateOtp = generateOtp;
console.log((0, exports.generateOtp)());
//# sourceMappingURL=index.js.map