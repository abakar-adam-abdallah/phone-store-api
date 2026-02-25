import { IsBoolean, IsNumber, IsOptional, Min } from 'class-validator';

export class UpdatePhoneDto {
  @IsOptional() brand?: string;
  @IsOptional() model?: string;

  @IsOptional() @IsNumber() @Min(0)
  price?: number;

  @IsOptional() @IsBoolean()
  inStock?: boolean;
}
