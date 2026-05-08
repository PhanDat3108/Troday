export interface IProperty {
    Id?: string;
    LandlordId: string;
    Name: string;
    Description?: string;
    Address: string;
    City: string;
    District: string;
    Ward: string;
    Latitude?: number;
    Longitude?: number;
    Status?: 'ACTIVE' | 'MAINTENANCE' | 'INACTIVE';
    CreatedAt?: Date;
    UpdatedAt?: Date;
}
export interface FormIProperty {
    
    Name: string;
    Description?: string;
    Address: string;
    City: string;
    District: string;
    Ward: string;
    Latitude?: number;
    Longitude?: number;
    Status?: 'ACTIVE' | 'MAINTENANCE' | 'INACTIVE';
    CreatedAt?: Date;
    UpdatedAt?: Date;
}