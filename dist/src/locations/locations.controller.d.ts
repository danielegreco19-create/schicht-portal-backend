import { LocationsService } from './locations.service';
import { CreateLocationDto } from './dto/create-location.dto';
export declare class LocationsController {
    private svc;
    constructor(svc: LocationsService);
    list(): Promise<import("./entities/location.entity").Location[]>;
    create(dto: CreateLocationDto): Promise<import("./entities/location.entity").Location>;
    remove(id: number): Promise<{
        ok: boolean;
    }>;
}
