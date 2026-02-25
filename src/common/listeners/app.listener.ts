// import { Injectable } from '@nestjs/common';
// import { OnEvent } from '@nestjs/event-emitter';

// @Injectable()
// export class AppListener {
//   @OnEvent('user.registered')
//   handleUserRegistered(payload: any) {
//     console.log('✅ EVENT user.registered =>', payload);
//   }

//   @OnEvent('phone.created')
//   handlePhoneCreated(payload: any) {
//     console.log('📱 EVENT phone.created =>', payload);
//   }
// }

import { Injectable } from '@nestjs/common';
import { OnEvent } from '@nestjs/event-emitter';

@Injectable()
export class AppListener {
  @OnEvent('order.created')
  onOrderCreated(payload: any) {
    console.log('🧾 order.created =>', payload);
  }

  @OnEvent('stock.reserved')
  onStockReserved(payload: any) {
    console.log('📦 stock.reserved =>', payload);
  }

  @OnEvent('payment.succeeded')
  onPaymentSucceeded(payload: any) {
    console.log('💳 payment.succeeded =>', payload);
  }

  @OnEvent('phone.sold')
  onPhoneSold(payload: any) {
    console.log('✅ phone.sold =>', payload);
  }

  @OnEvent('order.failed')
  onOrderFailed(payload: any) {
    console.log('❌ order.failed =>', payload);
  }
}
