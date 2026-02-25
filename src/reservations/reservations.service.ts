// import { BadRequestException, Injectable } from '@nestjs/common';
// import { InjectRepository } from '@nestjs/typeorm';
// import { Repository } from 'typeorm';
// import { PhonesRepository } from '../phones/repository/phones.repository';
// import { Reservation, ReservationStatus } from './entity/reservation.entity';

// @Injectable()
// export class ReservationsService {
//   constructor(
//     private readonly phonesRepo: PhonesRepository,
//     @InjectRepository(Reservation)
//     private readonly reservationsRepo: Repository<Reservation>,
//   ) {}

//   async create(userId: number, phoneId: number, quantity = 1) {
//     const phone = await this.phonesRepo.findById(phoneId);
//     if (!phone || !phone.inStock) {
//       throw new BadRequestException('Produit indisponible');
//     }

//     const existing = await this.reservationsRepo.findOne({
//       where: { phoneId, status: ReservationStatus.ACTIVE },
//     });
//     if (existing) throw new BadRequestException('Produit déjà réservé');

//     const expiresAt = new Date(Date.now() + 30 * 60 * 1000);

//     const reservation = this.reservationsRepo.create({
//       userId,
//       phoneId,
//       quantity,
//       status: ReservationStatus.ACTIVE,
//       expiresAt,
//     });

//     phone.inStock = false;
//     await this.phonesRepo.save(phone);

//     return this.reservationsRepo.save(reservation);
//   }
// }

import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PhonesRepository } from '../phones/repository/phones.repository';
import { Reservation, ReservationStatus } from './entity/reservation.entity';

@Injectable()
export class ReservationsService {  // ✅ export + pluriel
  constructor(
    private readonly phonesRepo: PhonesRepository,
    @InjectRepository(Reservation)
    private readonly reservationsRepo: Repository<Reservation>,
  ) {}

  async create(userId: number, phoneId: number, quantity = 1) {
    const phone = await this.phonesRepo.findById(phoneId);
    if (!phone || !phone.inStock) {
      throw new BadRequestException('Produit indisponible');
    }

    const existing = await this.reservationsRepo.findOne({
      where: { phoneId, status: ReservationStatus.ACTIVE },
    });
    if (existing) throw new BadRequestException('Produit déjà réservé');

    const expiresAt = new Date(Date.now() + 30 * 60 * 1000);

    const reservation = this.reservationsRepo.create({
      userId,
      phoneId,
      quantity,
      status: ReservationStatus.ACTIVE,
      expiresAt,
    });

    phone.inStock = false;
    await this.phonesRepo.save(phone);

    return this.reservationsRepo.save(reservation);
  }
}