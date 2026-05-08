import { create } from "node:domain";
import { propertyService } from "../services/property.service.js";
import { IProperty } from "../types/property.type.js";
import { Response, Request } from "express";
import { message } from "antd";
import { error } from "node:console";

export const propertyController = {
    createProperty: async (req: Request, res: Response): Promise<void> => {
        try {
            const propertyData: IProperty = req.body;
            propertyData.LandlordId = (req as any).user.id;
            const result = propertyService.createProperty(propertyData);
            res.status(201).json(
                {
                    success: true,
                    message: "Tạo khu trọ thành công",
                    data: propertyData
                }
            )
        }
        catch (err: any) {
            res.status(500).json({
                succes: false,
                message: "Lỗi khi thêm khu trọ",
                error: err.message,
            })
        }
    },
    getPropertiesByLandLord: async (req: Request, res: Response): Promise<void> => {
        try {
            const landlordId = (req as any).user.id;
            const result = await propertyService.getPropertiesByLandlord(landlordId);
            res.status(201).json({
                success: true,
                message: "Hiển thị danh sách khu trọ thành công",
                data: result
            })
        }
        catch (err: any) {
            res.status(500).json({
                succes: false,
                message: "Lỗi khi lấy danh sách khu trọ",
                error: err.message,
            })
        }
    }


}