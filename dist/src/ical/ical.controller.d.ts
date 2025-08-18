import { IcalService } from './ical.service';
import type { Request } from 'express';
export declare class IcalController {
    private readonly ical;
    constructor(ical: IcalService);
    me(req: Request): Promise<string>;
    forUser(req: Request, id: string): Promise<string>;
}
