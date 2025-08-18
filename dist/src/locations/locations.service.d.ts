import { Repository } from 'typeorm';
import { Location } from './entities/location.entity';
export declare class LocationsService {
    private repo;
    constructor(repo: Repository<Location>);
    list(): Promise<Location[]>;
    create(name: string): Promise<Location>;
    remove(id: number): Promise<{
        ok: boolean;
    }>;
}
