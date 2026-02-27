import { Request, Response } from 'express';
import Package from '../models/package.model';

class PackagesController {
    public async getPackages(req: Request, res: Response): Promise<void> {
        try {
            const packages = await Package.find();
            res.status(200).json(packages);
        } catch (error: any) {
            res.status(500).json({ message: 'Error retrieving packages', error: error.message });
        }
    }

    public async getPackageDetails(req: Request, res: Response): Promise<void> {
        const { id } = req.params;
        try {
            const pkg = await Package.findById(id);
            if (!pkg) {
                res.status(404).json({ message: 'Package not found' });
                return;
            }
            res.status(200).json(pkg);
        } catch (error: any) {
            res.status(500).json({ message: 'Error retrieving package', error: error.message });
        }
    }

    public async createPackage(req: Request, res: Response): Promise<void> {
        try {
            const newPackage = new Package(req.body);
            const savedPackage = await newPackage.save();
            res.status(201).json(savedPackage);
        } catch (error: any) {
            res.status(500).json({ message: 'Error creating package', error: error.message });
        }
    }

    public async updatePackage(req: Request, res: Response): Promise<void> {
        const { id } = req.params;
        try {
            const updatedPackage = await Package.findByIdAndUpdate(id, req.body, { new: true });
            if (!updatedPackage) {
                res.status(404).json({ message: 'Package not found' });
                return;
            }
            res.status(200).json(updatedPackage);
        } catch (error: any) {
            res.status(500).json({ message: 'Error updating package', error: error.message });
        }
    }

    public async deletePackage(req: Request, res: Response): Promise<void> {
        const { id } = req.params;
        try {
            const deletedPackage = await Package.findByIdAndDelete(id);
            if (!deletedPackage) {
                res.status(404).json({ message: 'Package not found' });
                return;
            }
            res.status(200).json({ message: 'Package deleted successfully' });
        } catch (error: any) {
            res.status(500).json({ message: 'Error deleting package', error: error.message });
        }
    }
}

export default new PackagesController();