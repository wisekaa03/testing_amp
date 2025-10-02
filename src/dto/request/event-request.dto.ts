import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty, IsNumber } from 'class-validator';

export class EventRequest {
  @ApiProperty({ example: 'Игра престолов', description: 'Название мероприятия' })
  @IsNotEmpty()
  @IsString()
  name: string;

  @ApiProperty({ example: 100, description: 'Количество мест' })
  @IsNotEmpty()
  @IsNumber()
  total_seats: number;
}
