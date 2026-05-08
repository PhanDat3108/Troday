import React from 'react';
import type { TableProps } from '../types/ui.type';


export default function Table<T>({
    data,
    columns,
    isLoading = false,
    emptyMessage = "Không có dữ liệu"
}: TableProps<T>) {
    if (isLoading) {
        return <div className="p-8 text-center text-gray-500 border rounded">Đang tải dữ liệu...</div>;
    }
    return (

        data.length === 0 ? (
            <tr>
                <td colSpan={columns.length} className="px-6 py-8 text-center text-gray-500">
                    {emptyMessage}
                </td>
            </tr>
        ) : (
            <div>
                <table>
                    <thead>
                        <tr>
                            {columns.map((colhead, index) => (
                                <th key={index} >
                                    {colhead.header}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {data.map((row, rowindex) => (
                            <tr key={rowindex}>{columns.map((colbody, colindex) => (
                                <td key={colindex}>
                                    {colbody.render ? colbody.render(row)
                                        : colbody.accessorKey ? (row[colbody.accessorKey] as React.ReactNode)
                                            : null}
                                </td>
                            ))}</tr>
                        ))}
                    </tbody>
                </table>
            </div>
        )

    )
}

