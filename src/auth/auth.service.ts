import {
  ConflictException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { TipoUsuario } from '@prisma/client';
import * as bcrypt from 'bcrypt';
import { PrismaService } from '../prisma/prisma.service';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';

@Injectable()
export class AuthService {
  constructor(
    private prisma: PrismaService,
    private jwtService: JwtService,
  ) {}

  async register(dto: RegisterDto) {
    const existente = await this.prisma.usuario.findFirst({
      where: { OR: [{ email: dto.email }, { cpf: dto.cpf }] },
    });

    if (existente) {
      throw new ConflictException('CPF ou email ja cadastrado');
    }

    const senhaHash = await bcrypt.hash(dto.senha, 10);

    const usuario = await this.prisma.usuario.create({
      data: {
        nome: dto.nome,
        cpf: dto.cpf,
        email: dto.email,
        telefone: dto.telefone,
        senha: senhaHash,
        tipo_usuario: dto.tipo_usuario ?? TipoUsuario.APOSTADOR,
      },
      select: {
        id: true,
        nome: true,
        email: true,
        cpf: true,
        telefone: true,
        tipo_usuario: true,
        status: true,
      },
    });

    return {
      usuario,
      access_token: this.generateToken(usuario),
    };
  }

  async login(dto: LoginDto) {
    const usuario = await this.prisma.usuario.findUnique({
      where: { email: dto.email },
    });

    if (!usuario) {
      throw new UnauthorizedException('Credenciais invalidas');
    }

    const senhaValida = await bcrypt.compare(dto.senha, usuario.senha);

    if (!senhaValida) {
      throw new UnauthorizedException('Credenciais invalidas');
    }

    if (usuario.status !== 'ATIVO') {
      throw new UnauthorizedException('Usuario inativo');
    }

    const { senha: _, ...usuarioSemSenha } = usuario;

    return {
      usuario: usuarioSemSenha,
      access_token: this.generateToken(usuario),
    };
  }

  private generateToken(usuario: { id: number; email: string; tipo_usuario: TipoUsuario }) {
    return this.jwtService.sign({
      sub: usuario.id,
      email: usuario.email,
      tipo_usuario: usuario.tipo_usuario,
    });
  }
}
