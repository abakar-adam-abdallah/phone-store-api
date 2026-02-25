// import { Module } from '@nestjs/common';
// import { TypeOrmModule } from '@nestjs/typeorm';
// import { Phone } from './entity/phone.entity';
// import { PhonesController } from './controller/phones.controller';
// import { PhonesService } from './service/phones.service';
// import { PhonesRepository } from './repository/phones.repository';

// @Module({
//   imports: [TypeOrmModule.forFeature([Phone])],
//   controllers: [PhonesController],
//   providers: [PhonesService, PhonesRepository],
// })
// export class PhonesModule {}

// ----------- 2 --------------
// import { Module } from '@nestjs/common';
// import { TypeOrmModule } from '@nestjs/typeorm';

// import { Phone } from './entity/phone.entity';
// import { PhonesController } from './controller/phones.controller';
// import { PhonesService } from './service/phones.service';
// import { PhonesRepository } from './repository/phones.repository';

// @Module({
//   imports: [TypeOrmModule.forFeature([Phone])],
//   controllers: [PhonesController],
//   providers: [PhonesService, PhonesRepository],
// })
// export class PhonesModule {}


import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { Phone } from './entity/phone.entity';
import { PhonesController } from './controller/phones.controller';
import { PhonesService } from './service/phones.service';
import { PhonesRepository } from './repository/phones.repository';

@Module({
  imports: [TypeOrmModule.forFeature([Phone])],
  controllers: [PhonesController],
  providers: [PhonesService, PhonesRepository],
  exports: [PhonesRepository], // ✅ une seule fois
})
export class PhonesModule {}