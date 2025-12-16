export enum Gender {
    Male = 'M',
    Female = 'F',
}

export type RegisterData = {
    gender?: Gender;
    firstName: string;
    lastName: string;
    email: string;
    password: string;
    confirmPassword?: string;
};

export type NewAccount = {
    gender: Gender;
    firstName: string;
    lastName: string;
    email: string;
    password: string;
};

export type Credentials = {
    email: string;
    password: string;
};