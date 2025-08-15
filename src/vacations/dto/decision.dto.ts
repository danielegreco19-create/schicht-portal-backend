import { IsBoolean, IsIn, IsOptional } from 'class-validator';
export class DecisionDto {
  @IsIn(['approved','rejected']) status: 'approved'|'rejected';
  @IsOptional() @IsBoolean() forceUnassign?: boolean;
}
