import { Role } from "./role.type";


export interface Register {
    id: string,
    name: string,
    email: string,
    password: string,
    role: Role
}