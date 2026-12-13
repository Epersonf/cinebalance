import { Type } from 'class-transformer';
import { IsArray, ValidateNested } from 'class-validator';
import { MoviePool } from '../domain/MoviePool';

export class AppState {
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => MoviePool)
  pools!: MoviePool[];
}
