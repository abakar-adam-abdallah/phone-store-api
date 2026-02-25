import { Body, Controller, Post, UseGuards } from '@nestjs/common';
import { OrdersService } from './orders.service';
import { JwtAuthGuard } from '../auth/jwt/jwt-auth.guard';

@UseGuards(JwtAuthGuard)
@Controller('api/orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Post('simulate')
  simulateSale(@Body() body: { phoneId: number; quantity?: number }) {
    return this.ordersService.simulateSale(body.phoneId, body.quantity ?? 1);
  }
}
