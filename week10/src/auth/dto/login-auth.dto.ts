import { PartialType } from '@nestjs/mapped-types';
import { RegisterDto } from './register-auth.dto.js';
import { IsEmail,IsString } from 'class-validator';

export class LoginDto {
    @IsEmail()
    email: string;

    @IsString()
    password: string;
}
