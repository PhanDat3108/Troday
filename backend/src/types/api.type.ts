
export interface ApiResponse<T = any> {
    success: boolean;
    message: string;
    data?: T;
}
export interface JwtPayload {
    id: string;
    email: string;
    role: 'Admin' | 'Landlord' | 'Tenant';
}
