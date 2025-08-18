import { DataSource } from 'typeorm';
export declare class ReputationService {
    private ds;
    constructor(ds: DataSource);
    getPolicy(): Promise<any>;
    updatePolicy(payload: any): Promise<any>;
    stats(): Promise<{
        banned: any;
        observe: any;
        cooldown: any;
    }>;
    recompute(): Promise<{
        transitions: any;
    }>;
}
