import { ReputationAdminService } from './reputation.admin.service';
export declare class ReputationAdminController {
    private svc;
    constructor(svc: ReputationAdminService);
    list(state?: string, q?: string, limit?: string, offset?: string): Promise<{
        items: any;
        total: any;
        limit: number;
        offset: number;
    }>;
    audit(ip?: string, limit?: string): Promise<any>;
    ban(ip: string): Promise<{
        ok: boolean;
        status: number;
    }>;
    unban(ip: string): Promise<{
        ok: boolean;
        status: number;
    }>;
}
