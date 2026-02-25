// import { Module } from '@nestjs/common';
// import { TypeOrmModule } from '@nestjs/typeorm';
// import { EventEmitterModule } from '@nestjs/event-emitter';

// import { PhonesModule } from './phones/phones.module';
// import { UsersModule } from './users/users.module';
// import { AuthModule } from './auth/auth.module';
// import { AppListener } from './common/listeners/app.listener';
// import { ReservationsModule } from './reservations/reservations.module';


// @Module({
//   imports: [
//     EventEmitterModule.forRoot(),

//     TypeOrmModule.forRoot({
//       type: 'mysql',
//       host: 'localhost',
//       port: 3306,
//       username: 'root',
//       password: '',
//       database: 'phone_store',
//       autoLoadEntities: true,
//       synchronize: true,
//     }),

//     UsersModule,
//     AuthModule,
//     PhonesModule,
//   ],
//   providers: [AppListener],
// })
// export class AppModule {}



import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EventEmitterModule } from '@nestjs/event-emitter';

import { PhonesModule } from './phones/phones.module';
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';
import { AppListener } from './common/listeners/app.listener';
import { ReservationsModule } from './reservations/reservations.module';

@Module({
  imports: [
    EventEmitterModule.forRoot(),

    TypeOrmModule.forRoot({
      type: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'root',
      password: '',
      database: 'phone_store',
      autoLoadEntities: true,
      synchronize: true,
    }),

    UsersModule,
    AuthModule,
    PhonesModule,
    ReservationsModule, // ✅ IMPORTANT : sinon /api/reservations n'existe pas
  ],
  providers: [AppListener],
})
export class AppModule {}