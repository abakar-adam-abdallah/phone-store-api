import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, FindManyOptions } from 'typeorm';
import { Phone } from '../entity/phone.entity';

@Injectable()
export class PhonesRepository {
  constructor(
    @InjectRepository(Phone)
    private readonly repo: Repository<Phone>,
  ) {}

  createAndSave(data: Partial<Phone>) {
    return this.repo.save(this.repo.create(data));
  }

  findAll() {
    return this.repo.find({ order: { id: 'ASC' } });
  }

  findById(id: number) {
    return this.repo.findOne({ where: { id } });
  }

  save(phone: Phone) {
    return this.repo.save(phone);
  }

  async updateById(id: number, data: Partial<Phone>) {
    await this.repo.update({ id }, data);
    return this.findById(id);
  }

  deleteById(id: number) {
    return this.repo.delete({ id });
  }

  setStock(id: number, inStock: boolean) {
    return this.repo.update({ id }, { inStock });
  }

  // ✅ nécessaire pour la pagination
  findAndCount(options: FindManyOptions<Phone>) {
    return this.repo.findAndCount(options);
  }
}