import { IsEmail, isNumber, IsString, MinLength } from 'class-validator';

export class CreateTaskDto {
   
    @IsString()
    @MinLength(3, {message : "nama harus lebih panjang dari 3"})
    name: string;

    @IsString()
    major: string;

    @IsString()
    @IsEmail()
    email:string;
    
    
}

