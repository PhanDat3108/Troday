import React from "react";
import { useState } from "react";
import { propertyService } from "../services/property.service";
import type { FormIProperty } from "../types/property.type";
import Input from '../components/Input';
import { Button } from '../components/Button';


export default function PropertyManager() {

    const [formData, setFormData] = useState<FormIProperty>({
        "Name": "",
        "Address": "",
        "City": "",
        "District": "",
        "Ward": ""

    })
    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    }
    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        try {
            const res = await propertyService.createProperty(formData);
            if (res.success) {
                alert("Thành công thêm khu trọ")
                setFormData({ Name: "", Address: "", City: "", District: "", Ward: "" });
            }
            else {
                alert("Lỗi: " + res.message);
            }
        }
        catch {
            alert("Lỗi kết nối server")

        }

    }
    return (
        <div>
            <form onSubmit={handleSubmit}>
                <Input type="text" name="Name" placeholder="ABC" value={formData.Name} onChange={handleChange} required></Input>
                <Input type="text" name="Address" placeholder="Abc" value={formData.Address} onChange={handleChange} required></Input>
                <Input type="text" name="City" placeholder="ABC" value={formData.City} onChange={handleChange} required></Input>
                <Input type="text" name="District" placeholder="ABC" value={formData.District} onChange={handleChange} required></Input>
                <Input type="text" name="Ward" placeholder="ABC" value={formData.Ward} onChange={handleChange} required></Input>
                <Button type="submit" text="Send"></Button>
            </form>
        </div>
    )
}