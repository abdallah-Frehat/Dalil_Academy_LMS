// Matches RegisterDto in the API (the server always assigns the Student role)
export interface RegisterDto {
  email: string;
  password: string;
  fullName: string;
  phoneNumber: string;
  roles: string;
}
