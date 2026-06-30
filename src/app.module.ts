import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { APP_FILTER, APP_GUARD, APP_INTERCEPTOR } from '@nestjs/core';
import { ApostasModule } from './apostas/apostas.module';
import { AuthModule } from './auth/auth.module';
import { JwtAuthGuard } from './auth/guards/jwt-auth.guard';
import { RolesGuard } from './auth/guards/roles.guard';
import { CampanhaOpcoesModule } from './campanha-opcoes/campanha-opcoes.module';
import { CampanhasModule } from './campanhas/campanhas.module';
import { AllExceptionsFilter } from './common/filters/all-exceptions.filter';
import { ResponseInterceptor } from './common/interceptors/response.interceptor';
import { MeiosPagamentoModule } from './meios-pagamento/meios-pagamento.module';
import { PrismaModule } from './prisma/prisma.module';
import { TiposCampanhaModule } from './tipos-campanha/tipos-campanha.module';
import { UsuariosModule } from './usuarios/usuarios.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    PrismaModule,
    AuthModule,
    UsuariosModule,
    TiposCampanhaModule,
    MeiosPagamentoModule,
    CampanhasModule,
    CampanhaOpcoesModule,
    ApostasModule,
  ],
  providers: [
    { provide: APP_GUARD, useClass: JwtAuthGuard },
    { provide: APP_GUARD, useClass: RolesGuard },
    { provide: APP_FILTER, useClass: AllExceptionsFilter },
    { provide: APP_INTERCEPTOR, useClass: ResponseInterceptor },
  ],
})
export class AppModule {}
