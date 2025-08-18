import { QuotasService } from './quotas.service';
import { SetQuotaDto } from './dto/set-quota.dto';
export declare class QuotasController {
    private svc;
    constructor(svc: QuotasService);
    list(userId?: string): Promise<import("./entities/quota.entity").VacationQuota[]>;
    set(dto: SetQuotaDto): Promise<import("./entities/quota.entity").VacationQuota>;
}
