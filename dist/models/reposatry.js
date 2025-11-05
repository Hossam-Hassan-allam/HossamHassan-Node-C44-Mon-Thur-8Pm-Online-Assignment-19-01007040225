"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.reposatry = void 0;
class reposatry {
    model;
    constructor(model) {
        this.model = model;
    }
    async findAll(filter, projection, option) {
        return this.model.find(filter, projection, option);
    }
    async findOnewithid(id) {
        return this.model.findById(id);
    }
    async create(item) {
        return this.model.create(item);
    }
    async update(filter, Update) {
        return this.model.findByIdAndUpdate(filter, Update);
    }
    async deleteonewithid(id) {
        return this.model.findByIdAndDelete(id);
    }
}
exports.reposatry = reposatry;
//# sourceMappingURL=reposatry.js.map