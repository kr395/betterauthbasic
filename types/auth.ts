// types/auth.ts
export interface AuthFormData {
    email: string;
    password: string;
    name?: string;
}
  
export interface NavItem {
    href: string;
    label: string;
}
  
export type AuthFormType = 'signin' | 'signup';