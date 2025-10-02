import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsNumber, IsString, Length } from 'class-validator';

export class ReserveRequest {
  @ApiProperty({ example: 1, description: 'ID мероприятия' })
  @IsNotEmpty()
  @IsNumber()
  event_id: number;

  @ApiProperty({ example: '123', description: 'ID пользователя' })
  @IsNotEmpty()
  @IsString()
  @Length(1, 50)
  user_id: string;
}
