import { MigrationInterface, QueryRunner } from "typeorm";
export declare class AuthViewsAndFunctions1710000001001 implements MigrationInterface {
    name: string;
    up(queryRunner: QueryRunner): Promise<void>;
    down(queryRunner: QueryRunner): Promise<void>;
}
