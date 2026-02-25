import { Module } from '@nestjs/common';
import { OrdersController } from './orders.controller';
import { OrdersService } from './orders.service';
import { PhonesModule } from '../phones/phones.module';

@Module({
  imports: [PhonesModule],
  controllers: [OrdersController],
  providers: [OrdersService],
})
export class OrdersModule {}
