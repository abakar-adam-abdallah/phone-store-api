// import { IsInt, Min } from 'class-validator';

// export class CreateReservationDto {
//   @IsInt()
//   @Min(1)
//   phoneId: number;

//   @IsInt()
//   @Min(1)
//   quantity: number = 1;
// }


import { IsInt, IsOptional, Min } from 'class-validator';

export class CreateReservationDto {
  @IsInt()
  @Min(1)
  phoneId: number;

  @IsOptional()
  @IsInt()
  @Min(1)
  quantity?: number;
}