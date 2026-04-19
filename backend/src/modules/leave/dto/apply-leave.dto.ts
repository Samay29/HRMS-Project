import { IsString, IsDateString, IsNumber, IsUUID } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class ApplyLeaveDto {
  @ApiProperty({ example: 'uuid-of-leave-type' })
  @IsUUID()
  leaveTypeId: string;

  @ApiProperty({ example: '2024-03-20' })
  @IsDateString()
  startDate: string;

  @ApiProperty({ example: '2024-03-22' })
  @IsDateString()
  endDate: string;

  @ApiProperty({ example: 2.5 })
  @IsNumber()
  numberOfDays: number;

  @ApiProperty({ example: 'Medical appointment' })
  @IsString()
  reason: string;
}