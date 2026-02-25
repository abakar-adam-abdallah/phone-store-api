import { IsBoolean, IsNotEmpty, IsNumber, Min } from 'class-validator';

export class CreatePhoneDto {
  @IsNotEmpty() brand: string;
  @IsNotEmpty() model: string;

  @IsNumber() @Min(0)
  price: number;

  @IsBoolean()
  inStock: boolean;
}
