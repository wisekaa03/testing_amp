import { ApiProperty } from '@nestjs/swagger';

export class ReserveResponse {
  @ApiProperty()
  event_id: number;

  @ApiProperty()
  user_id: string;
}
