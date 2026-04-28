import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';
import { AuthGuard } from './guard/auth.guard';

@Controller('auth')
export class AuthController {
    constructor(
        private readonly authService: AuthService
    ){}

    @Post('login')
    Login(@Body() loginDto: LoginDto){
        return this.authService.login(loginDto)
    }

    @Post('register')
    Register(@Body() registerDto: RegisterDto){
        return this.authService.register(registerDto)
    }

    @Get('profile')
    @UseGuards(AuthGuard)
    Profile(){
        return "Perfil del usuario"
    }
}
