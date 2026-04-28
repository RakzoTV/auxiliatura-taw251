import { BadRequestException, Injectable, UnauthorizedException } from '@nestjs/common';
import { UsuarioService } from 'src/usuario/usuario.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import * as bcryptjs from 'bcryptjs';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
    constructor(
        private readonly usuarioService: UsuarioService,
        private readonly jwtService: JwtService
    ){}

    async register(registerDto: RegisterDto){
        const usuario = await this.usuarioService.fimdOneByEmail(registerDto.email)
        if(usuario){
            throw new BadRequestException("El correo ya esta registrado")
        }
        const hashedPassword = await bcryptjs.hash(registerDto.password, 10)

        await this.usuarioService.create({
            user: registerDto.user,
            email: registerDto.email,
            password: hashedPassword
        })

        return usuario;

    }

    async login(loginDto: LoginDto){
        const usuario = await this.usuarioService.fimdOneByEmail(loginDto.email)
        if(!usuario){
            throw new UnauthorizedException("Email Invalido")
        }

        const isPasswordValid = await bcryptjs.compare(loginDto.password, usuario.password)
        if(!isPasswordValid){
            throw new UnauthorizedException("Contraseña Invalida")
        }

        const payload = { 
            idUsuario: usuario.idUsuario,
            email: usuario.email
        }

        const token = await this.jwtService.signAsync(payload);

        return {
            token: token,
            usuario: {
                email: usuario.email
            }

        };
    }
}
