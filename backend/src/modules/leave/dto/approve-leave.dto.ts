import { IsString, IsEnum, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class ApproveLeaveDto {
  @ApiProperty({ example: 'Approved', enum: ['Approved', 'Rejected'] })
  @IsEnum(['Approved', 'Rejected'])
  status: string;

  @ApiProperty({ example: 'Not enough staff during this period', required: false })
  @IsOptional()
  @IsString()
  rejectionReason?: string;
}