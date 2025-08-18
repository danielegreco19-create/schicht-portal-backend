import { SchedulerService } from './scheduler.service';
export declare class SchedulerController {
    private svc;
    constructor(svc: SchedulerService);
    plan(week: string): Promise<{
        ok: boolean;
        summary: any[];
    }>;
}
