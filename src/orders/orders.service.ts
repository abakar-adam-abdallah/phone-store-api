import { Injectable, BadRequestException } from '@nestjs/common';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { PhonesRepository } from '../phones/repository/phones.repository';

@Injectable()
export class OrdersService {
  constructor(
    private readonly phonesRepo: PhonesRepository,
    private readonly events: EventEmitter2,
  ) {}

  async simulateSale(phoneId: number, quantity: number) {
    if (quantity <= 0) throw new BadRequestException('Quantity invalide');

    // 1) Order created
    const orderId = Date.now(); // simulation
    this.events.emit('order.created', { orderId, phoneId, quantity });

    // 2) Stock check + reserve
    const phone = await this.phonesRepo.findById(phoneId);
    if (!phone || !phone.inStock) {
      this.events.emit('order.failed', { orderId, reason: 'OUT_OF_STOCK', phoneId });
      throw new BadRequestException('Produit indisponible');
    }

    this.events.emit('stock.reserved', { orderId, phoneId, quantity });

    // 3) Payment ok (simulation)
    this.events.emit('payment.succeeded', { orderId, amount: phone.price * quantity });

    // 4) Sold
    this.events.emit('phone.sold', { orderId, phoneId, brand: phone.brand, model: phone.model });

    return { ok: true, orderId, message: 'Vente simulée avec succès ✅' };
  }
}
