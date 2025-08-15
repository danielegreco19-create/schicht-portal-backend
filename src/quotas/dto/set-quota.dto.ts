import { IsInt, IsString, Min } from 'class-validator';
export class SetQuotaDto {
  @IsString() userId: string;
  @IsInt() year: number;
  @IsInt() @Min(0) totalDays: number;
}
