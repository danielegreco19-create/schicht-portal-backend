import { IsInt, IsNotEmpty, IsString, Matches, Min } from 'class-validator';

export class CreateShiftTypeDto {
  @IsString() @IsNotEmpty()
  code: string;

  // Format HH:MM
  @IsString()
  @Matches(/^\d{2}:\d{2}$/)
  startTime: string;

  @IsString()
  @Matches(/^\d{2}:\d{2}$/)
  endTime: string;

  @IsInt() @Min(1)
  minStaff: number;

  @IsInt() @Min(1)
  maxStaff: number;
}
