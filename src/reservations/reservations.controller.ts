// import { Body, Controller, Post, Req, UseGuards } from '@nestjs/common';
// import { JwtAuthGuard } from '../auth/jwt/jwt-auth.guard';
// import { ReservationsService } from './reservations.service';
// import { CreateReservationDto } from './dto/create-reservation.dto';

// @UseGuards(JwtAuthGuard)
// @Controller('api/reservations')
// export class ReservationsController {
//   constructor(private readonly reservationsService: ReservationsService) {}

//   @Post()
//   create(@Req() req: any, @Body() dto: CreateReservationDto) {
//     return this.reservationsService.create(req.user.sub, dto.phoneId, dto.quantity ?? 1);
//   }
// }


import { Body, Controller, Post, Req, UseGuards, UnauthorizedException } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt/jwt-auth.guard';
import { ReservationsService } from './reservations.service';
import { CreateReservationDto } from './dto/create-reservation.dto';

@UseGuards(JwtAuthGuard)
@Controller('api/reservations')
export class ReservationsController {
  constructor(private readonly reservationsService: ReservationsService) {}

  @Post()
  create(@Req() req: any, @Body() dto: CreateReservationDto) {
    // ✅ récupère l'id utilisateur quelle que soit la forme du payload JWT
    const userId = req.user?.sub ?? req.user?.id ?? req.user?.userId;

    if (!userId) {
      throw new UnauthorizedException('Utilisateur non authentifié (id manquant dans le token)');
    }

    return this.reservationsService.create(Number(userId), dto.phoneId, dto.quantity ?? 1);
  }
}