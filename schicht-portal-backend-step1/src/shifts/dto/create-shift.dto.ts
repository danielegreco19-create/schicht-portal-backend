import { IsBoolean, IsDateString, IsInt, IsNotEmpty, IsNumber, IsString, Min } from 'class-validator';

export class CreateShiftDto {
  @IsDateString()
  date: string; // YYYY-MM-DD

  @IsNumber()
  shiftTypeId: number;

  @IsString()
  @IsNotEmpty()
  location: string;

  @IsInt() @Min(1)
  requiredStaff: number;

  @IsBoolean()
  published: boolean;
}
