import bcrypt from 'bcrypt';

const SALT_ROUNDS = 10;

/**
 mã hoá
 * @param plainPassword - Mật khẩu gốc
 * @returns Mật khẩu đã băm nhuyễn 
 */
export const hashPassword = async (plainPassword: string): Promise<string> => {
    return await bcrypt.hash(plainPassword, SALT_ROUNDS);

}
/**
 *  Hàm kiểm tra mật khẩu 
 * @param plainPassword - Mật khẩu người dùng vừa gõ vào form Login
 * @param hashedPassword - Mật khẩu dạng băm đang lưu trong MySQL
 * @returns true 
 */
export const comparePassword = async (plainPassword: string, hashedPassword: string): Promise<boolean> => {

    return await bcrypt.compare(plainPassword, hashedPassword);
};
