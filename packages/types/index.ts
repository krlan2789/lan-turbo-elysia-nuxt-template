export interface User {
    id: string;
    name: string;
    email?: string;
}

export interface ApiResponse<T> {
    data: T;
    message?: string;
    success: boolean;
}

export interface ButtonProps {
    onClick?: () => void;
    variant?: 'primary' | 'secondary' | 'danger';
}