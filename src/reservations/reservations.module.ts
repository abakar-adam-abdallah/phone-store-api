// import { Module } from '@nestjs/common';
// import { TypeOrmModule } from '@nestjs/typeorm';
// import { ReservationsController } from './reservations.controller';
// import { ReservationsService } from './reservations.service';
// import { Reservation } from './entity/reservation.entity';
// import { PhonesModule } from '../phones/phones.module';

// @Module({
//   imports: [
//     TypeOrmModule.forFeature([Reservation]), // ✅ obligatoire
//     PhonesModule,
//   ],
//   controllers: [ReservationsController],
//   providers: [ReservationsService],
// })
// export class ReservationsModule {}


// import { Module } from '@nestjs/common';
// import { TypeOrmModule } from '@nestjs/typeorm';
// import { ReservationsController } from './reservations.controller';
// import { ReservationsService } from './reservations.service';
// import { Reservation } from './entity/reservation.entity';
// import { PhonesModule } from '../phones/phones.module';

// @Module({
//   imports: [TypeOrmModule.forFeature([Reservation]), PhonesModule],
//   controllers: [ReservationsController],
//   providers: [ReservationsService],
// })
// export class ReservationsModule {}

import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ReservationsController } from './reservations.controller';
import { ReservationsService } from './reservations.service';
import { Reservation } from './entity/reservation.entity';
import { PhonesModule } from '../phones/phones.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([Reservation]),
    PhonesModule,
  ],
  controllers: [ReservationsController],
  providers: [ReservationsService],
})
export class ReservationsModule {}