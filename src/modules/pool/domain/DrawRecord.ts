import { IsNotEmpty, IsObject, IsString } from 'class-validator';

export class DrawRecord {
  @IsString() @IsNotEmpty() id = '';
  @IsString() drawnAt = '';
  @IsString() movieTitle = '';
  @IsString() winnerId = '';
  @IsObject() quotasBefore: Record<string, number> = {};
  @IsObject() quotasAfter: Record<string, number> = {};
}
