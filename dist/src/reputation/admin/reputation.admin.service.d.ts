import { DataSource } from 'typeorm';
export declare class ReputationAdminService {
    private ds;
    private banhook;
    private token;
    constructor(ds: DataSource);
    list(params: {
        state?: string;
        q?: string;
        limit?: number;
        offset?: number;
    }): Promise<{
        items: any;
        total: any;
        limit: number;
        offset: number;
    }>;
    audit(ip?: string, limit?: number): Promise<any>;
    ban(ip: string): Promise<{
        ok: boolean;
        status: number;
    }>;
    unban(ip: string): Promise<{
        ok: boolean;
        status: number;
    }>;
}
