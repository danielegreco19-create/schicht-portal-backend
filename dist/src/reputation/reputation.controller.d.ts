import { ReputationService } from './reputation.service';
export declare class ReputationController {
    private svc;
    constructor(svc: ReputationService);
    getPolicy(): Promise<any>;
    updatePolicy(body: any): Promise<any>;
    stats(): Promise<{
        banned: any;
        observe: any;
        cooldown: any;
    }>;
    recompute(): Promise<{
        transitions: any;
    }>;
}
