import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface AlertLog {
    latitude: number;
    longitude: number;
    timestamp: bigint;
}
export interface T {
    theme: string;
    contactName: string;
    contactPhone: string;
}
export interface UserProfile {
    name: string;
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    getAboutContent(): Promise<string>;
    getAlertHistory(): Promise<Array<AlertLog>>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getIntegrationConfig(): Promise<string>;
    getUserConfig(): Promise<T>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    logAlert(latitude: number, longitude: number): Promise<void>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    saveUserConfig(contactName: string, contactPhone: string, theme: string): Promise<void>;
}
