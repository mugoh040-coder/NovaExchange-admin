"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const package_model_1 = __importDefault(require("../models/package.model"));
class PackagesController {
    getPackages(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const packages = yield package_model_1.default.find();
                res.status(200).json(packages);
            }
            catch (error) {
                res.status(500).json({ message: 'Error retrieving packages', error: error.message });
            }
        });
    }
    getPackageDetails(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            const { id } = req.params;
            try {
                const pkg = yield package_model_1.default.findById(id);
                if (!pkg) {
                    res.status(404).json({ message: 'Package not found' });
                    return;
                }
                res.status(200).json(pkg);
            }
            catch (error) {
                res.status(500).json({ message: 'Error retrieving package', error: error.message });
            }
        });
    }
    createPackage(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const newPackage = new package_model_1.default(req.body);
                const savedPackage = yield newPackage.save();
                res.status(201).json(savedPackage);
            }
            catch (error) {
                res.status(500).json({ message: 'Error creating package', error: error.message });
            }
        });
    }
    updatePackage(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            const { id } = req.params;
            try {
                const updatedPackage = yield package_model_1.default.findByIdAndUpdate(id, req.body, { new: true });
                if (!updatedPackage) {
                    res.status(404).json({ message: 'Package not found' });
                    return;
                }
                res.status(200).json(updatedPackage);
            }
            catch (error) {
                res.status(500).json({ message: 'Error updating package', error: error.message });
            }
        });
    }
    deletePackage(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            const { id } = req.params;
            try {
                const deletedPackage = yield package_model_1.default.findByIdAndDelete(id);
                if (!deletedPackage) {
                    res.status(404).json({ message: 'Package not found' });
                    return;
                }
                res.status(200).json({ message: 'Package deleted successfully' });
            }
            catch (error) {
                res.status(500).json({ message: 'Error deleting package', error: error.message });
            }
        });
    }
}
exports.default = new PackagesController();
