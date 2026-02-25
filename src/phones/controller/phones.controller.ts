import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Put,
  Query,
  UseGuards,
} from '@nestjs/common';

import { PhonesService } from '../service/phones.service';
import { CreatePhoneDto } from '../dto/create-phone.dto';
import { UpdatePhoneDto } from '../dto/update-phone.dto';

import { JwtAuthGuard } from '../../auth/jwt/jwt-auth.guard';
import { RolesGuard } from '../../common/roles/roles.guard';
import { RequireRoles } from '../../common/roles/roles.decorator';
import { Role } from '../../common/roles/roles';

@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('api/phones')
export class PhonesController {
  constructor(private readonly phonesService: PhonesService) {}

  // ✅ route test admin
  @RequireRoles(Role.ADMIN)
  @Get('admin-only')
  adminRoute() {
    return { ok: true };
  }

  @RequireRoles(Role.ADMIN)
  @Post()
  create(@Body() dto: CreatePhoneDto) {
    return this.phonesService.create(dto);
  }

  // ✅ PAGINATION : /api/phones?page=1&limit=10
  @Get()
  findAll(
    @Query('page') page = '1',
    @Query('limit') limit = '10',
  ) {
    return this.phonesService.findAllPaginated(Number(page), Number(limit));
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.phonesService.findOne(id);
  }

  @RequireRoles(Role.ADMIN)
  @Put(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdatePhoneDto) {
    return this.phonesService.update(id, dto);
  }

  @RequireRoles(Role.ADMIN)
  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.phonesService.remove(id);
  }
}