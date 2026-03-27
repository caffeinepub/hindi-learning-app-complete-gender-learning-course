import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface UserProgress {
    moduleId: string;
    timeSpent: bigint;
    highestScore: bigint;
    completionPercentage: bigint;
    attempts: bigint;
    activityResults: Array<ActivityResult>;
    totalScore: bigint;
}
export interface UserProfile {
    username: string;
    lastActivity: bigint;
    level: bigint;
    progress: UserProgress;
    achievements: Array<string>;
}
export interface ActivityResult {
    timeSpent: bigint;
    activityId: string;
    score: bigint;
    totalAttempts: bigint;
    correctAnswers: bigint;
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    getActivityResults(): Promise<Array<ActivityResult>>;
    getActivityScore(activityId: string): Promise<bigint | null>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getModuleAttempts(moduleId: string): Promise<bigint | null>;
    getModuleCompletionPercentage(moduleId: string): Promise<bigint | null>;
    getModuleHighestScore(moduleId: string): Promise<bigint | null>;
    getModuleTimeSpent(moduleId: string): Promise<bigint | null>;
    getTotalModuleScore(moduleId: string): Promise<bigint | null>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    getUserProgress(): Promise<UserProgress | null>;
    isCallerAdmin(): Promise<boolean>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    saveUserProgress(moduleId: string, activityId: string, correctAnswers: bigint, totalAttempts: bigint, score: bigint, completionPercentage: bigint, timeSpent: bigint): Promise<void>;
}
