import React, { useState, useEffect } from 'react';
import { propertyService } from "../services/property.service";
import type { IProperty } from '../types/property.type';
import type { ColumnDef } from '../types/ui.type';
import Table from '../components/Table';

export default function PropertyList() {
    const [dataProperty, setDataProperty] = useState<IProperty[]>([]);
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    const columns: ColumnDef<IProperty>[] = [
        { header: 'Tên khu trọ', accessorKey: 'Name' },
        { header: 'Địa chỉ', accessorKey: 'Address' },
        { header: 'Thành phố', accessorKey: 'City' },
        { header: 'Quận/Huyện', accessorKey: 'District' },
        { header: 'Phường/Xã', accessorKey: 'Ward' },
        { header: 'Trạng thái', accessorKey: 'Status' }
    ];

    const fetchProperties = async () => {
        setIsLoading(true);
        setError(null);
        try {
            const res = await propertyService.getPropertiesByLandLord();
            if (res.success) {
                setDataProperty(res.data);
            }
            else {
                setError(res.message);
            }
        }
        catch (err) {
            setError("Lỗi kết nối máy chủ!")
        }
        finally {
            setIsLoading(false);
        }

    };
    useEffect(() => {
        fetchProperties();
    }, []);
    if (error) return <div className="text-red-500">Lỗi: {error}</div>;
    return (
        <div className="p-4">
            <h2 className="text-2xl font-bold mb-4">Danh sách khu trọ</h2>
            <Table columns={columns} data={dataProperty} isLoading={isLoading} />
        </div>
    )

}