import { Injectable, NotFoundException } from '@nestjs/common';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { PhonesRepository } from '../repository/phones.repository';
import { CreatePhoneDto } from '../dto/create-phone.dto';
import { UpdatePhoneDto } from '../dto/update-phone.dto';

@Injectable()
export class PhonesService {
  constructor(
    private readonly phonesRepo: PhonesRepository,
    private readonly events: EventEmitter2,
  ) {}

  async create(dto: CreatePhoneDto) {
    const phone = await this.phonesRepo.createAndSave(dto);

    this.events.emit('phone.created', {
      id: phone.id,
      brand: phone.brand,
      model: phone.model,
    });

    return phone;
  }

  // ✅ PAGINATION
  async findAllPaginated(page = 1, limit = 10) {
    const safePage = Number.isFinite(page) ? Math.max(1, page) : 1;
    const safeLimit = Number.isFinite(limit) ? Math.min(50, Math.max(1, limit)) : 10;

    const [items, total] = await this.phonesRepo.findAndCount({
      skip: (safePage - 1) * safeLimit,
      take: safeLimit,
      order: { id: 'ASC' },
    });

    return {
      page: safePage,
      limit: safeLimit,
      total,
      totalPages: Math.ceil(total / safeLimit),
      items,
    };
  }

  async findOne(id: number) {
    const phone = await this.phonesRepo.findById(id);
    if (!phone) throw new NotFoundException(`Phone ${id} introuvable`);
    return phone;
  }

  async update(id: number, dto: UpdatePhoneDto) {
    await this.findOne(id);
    return this.phonesRepo.updateById(id, dto);
  }

  async remove(id: number) {
    await this.findOne(id);
    await this.phonesRepo.deleteById(id);
    return { message: `Phone ${id} supprimé` };
  }
}