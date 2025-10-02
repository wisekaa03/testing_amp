import { ApiProperty } from '@nestjs/swagger';

export class EventResponse {
  @ApiProperty()
  id: number;

  @ApiProperty()
  name: string;

  @ApiProperty()
  total_seats: number;
}
