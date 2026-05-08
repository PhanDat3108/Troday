import axios from 'axios';
import type { FormIProperty, IProperty } from '../types/property.type';

const API_URL = 'http://localhost:3000/api/properties';

export const propertyService = {
    createProperty: async (propertyData: FormIProperty) => {
        try {

            const token = localStorage.getItem('accessToken');
            const response = await axios.post(API_URL, propertyData, {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });
            return response.data;

        } catch (error) {
            console.error("Lỗi API Thêm khu trọ:", error);

            if (axios.isAxiosError(error)) {
                return error.response?.data || {
                    success: false,
                    message: "Lỗi từ Backend nhưng không có message"
                };
            }
            return {
                success: false,
                message: "Mất kết nối server hoặc lỗi không xác định"
            };
        }
    },
    getPropertiesByLandLord: async () => {
        try {
            const token = localStorage.getItem('accessToken');
            const response = await axios.get(API_URL, {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });
            return response.data;
        }
        catch (error) {
            console.log(" Lỗi API lấy dữ liệu khu trọ", error);
            if (axios.isAxiosError(error)) {
                return error.response?.data || {
                    success: false,
                    message: "Lỗi từ Backend nhưng không có message"
                };
            }
            return {
                success: false,
                message: "Mất kết nối server hoặc lỗi không xác định"
            };
        }

    }
};