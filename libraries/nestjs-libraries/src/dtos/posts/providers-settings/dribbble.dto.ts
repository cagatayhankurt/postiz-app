import {
  IsDefined,
  IsOptional,
  IsString,
  MinLength,
} from 'class-validator';

export class DribbbleDto {
  @IsString()
  @IsDefined()
  @MinLength(1, {
    message: 'Title is required',
  })
  title: string;

  @IsString()
  @IsOptional()
  team: string;
}
