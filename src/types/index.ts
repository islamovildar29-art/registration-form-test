export interface User {
  id: string;
  email: string;
  name: string;
  password: string;
}

export interface RegisterForm {
  email: string;
  name: string;
  password: string;
}