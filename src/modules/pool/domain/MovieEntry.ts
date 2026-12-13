import { IsNotEmpty, IsString } from 'class-validator';

export class MovieEntry {
  @IsString() @IsNotEmpty() id = '';
  @IsString() @IsNotEmpty() title = '';
  @IsString() participantId = '';
  @IsString() addedAt = '';
}
