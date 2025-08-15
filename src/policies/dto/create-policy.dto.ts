import { IsBoolean, IsIn, IsNotEmpty, IsObject, IsOptional, IsString } from 'class-validator';

export class CreatePolicyDto {
  @IsIn(['global','user']) scope: 'global' | 'user';
  @IsOptional() @IsString() userId?: string;
  @IsIn(['allow_shift_type','deny_shift_type','weekly_hours_cap','min_rest_hours','no_consecutive','blackout','vacation_blackout'])
  type: 'allow_shift_type'|'deny_shift_type'|'weekly_hours_cap'|'min_rest_hours'|'no_consecutive'|'blackout'|'vacation_blackout';
  @IsObject() @IsNotEmpty() params: any;
  @IsOptional() @IsBoolean() active?: boolean;
}
