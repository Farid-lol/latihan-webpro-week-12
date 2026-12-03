import { IsEmail,IsString,MinLength,MaxLength, minLength, maxLength } from "class-validator";
export class RegisterDto {
    @IsEmail()
    email: string;

    @IsString()
    @MinLength(8)
    @MaxLength(72)
    password: string;
}
