import { PoliciesService } from './policies.service';
import { CreatePolicyDto } from './dto/create-policy.dto';
export declare class PoliciesController {
    private svc;
    constructor(svc: PoliciesService);
    list(): Promise<import("./entities/policy.entity").Policy[]>;
    create(dto: CreatePolicyDto): Promise<import("./entities/policy.entity").Policy>;
    remove(id: number): Promise<{
        ok: boolean;
    }>;
}
