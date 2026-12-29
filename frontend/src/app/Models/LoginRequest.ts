export interface LoginRequest {
    email: string;
    password: string;
}


export interface AuthResponce {
    token: string,
    expiresAt: string

}