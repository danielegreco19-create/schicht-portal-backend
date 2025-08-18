import { Controller, Get, Header, Param, Req, UseGuards, ForbiddenException } from '@nestjs/common';
import { IcalService } from './ical.service';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import type { Request } from 'express';

@Controller('ical')
@UseGuards(JwtAuthGuard)
export class IcalController {
  constructor(private readonly ical: IcalService) {}

  @Get('me.ics')
  @Header('Content-Type','text/calendar; charset=utf-8')
  async me(@Req() req: Request) {
    const u = (req as any).user;
    if (!u) throw new ForbiddenException('Nicht angemeldet');
    return this.ical.generateForUser(u.id);
  }

  @Get(':id.ics')
  @Header('Content-Type','text/calendar; charset=utf-8')
  async forUser(@Req() req: Request, @Param('id') id: string) {
    const u = (req as any).user;
    const isSelf = u?.id === id;
    const isManager = (u?.roles || []).some((r: any) => r.name === 'admin' || r.name === 'manager');
    if (!isSelf && !isManager) throw new ForbiddenException('Nicht erlaubt');
    return this.ical.generateForUser(id);
  }
}
