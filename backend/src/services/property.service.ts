import pool from "../config/db.js";
import { IProperty } from "../types/property.type.js";
import crypto from 'crypto';
export const propertyService = {
    createProperty: async (propertyData: IProperty) => {
        const newPropertyId = crypto.randomUUID();
        const [result] = await pool.query(`INSERT INTO Properties (Id, LandlordId, Name, Description, Address, City, District, Ward, Latitude, Longitude) 
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [

                newPropertyId,
                propertyData.LandlordId,
                propertyData.Name,
                propertyData.Description || null,
                propertyData.Address,
                propertyData.City,
                propertyData.District,
                propertyData.Ward,
                propertyData.Latitude || null,
                propertyData.Longitude || null
            ])
        return {
            ...propertyData,
            Id: newPropertyId,
            Status: 'Active'
        }

    },
    getPropertiesByLandlord: async (Landlordid: string) => {
        const [result] = await pool.query(`SELECT * FROM Properties WHERE Landlordid=?`, [Landlordid]);
        return result;
    }
}