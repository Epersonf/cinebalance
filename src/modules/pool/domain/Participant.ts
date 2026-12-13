import { IsEnum, IsInt, IsNotEmpty, IsString, Min } from 'class-validator';
import { AvatarType } from './AvatarType';

export class Participant {
  @IsString() @IsNotEmpty() id = '';
  @IsString() @IsNotEmpty() name = '';
  @IsString() color = '';
  @IsEnum(AvatarType) avatarType: AvatarType = AvatarType.Icon;
  @IsString() avatarValue = '';
  @IsInt() @Min(0) currentQuota = 0;
}
