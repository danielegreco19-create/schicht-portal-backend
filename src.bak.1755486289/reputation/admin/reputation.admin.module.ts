import { Module } from '@nestjs/common';
import { ReputationAdminService } from './reputation.admin.service';
import { ReputationAdminController } from './reputation.admin.controller';

@Module({ providers:[ReputationAdminService], controllers:[ReputationAdminController] })
export class ReputationAdminModule {}
