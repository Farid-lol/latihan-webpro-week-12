import { Injectable,UnauthorizedException } from "@nestjs/common";
import { PassportStrategy } from "@nestjs/passport";
import {ExtractJwt,Strategy} from 'passport-jwt';
import { PrismaService } from "../../prisma/prisma.service.js";
import { JWT_SECRET } from "../auth.constans.js";
import { Payload } from "@prisma/client/runtime/client";

interface JwtPayloud{
    sub : string;
    email :string;
}

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy){
    constructor(private readonly prisma: PrismaService){
        super({
            jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
            ignoreExpiration: false,
            secretOrKey: JWT_SECRET,
        });
    }

    async validate(payLoad : JwtPayloud){
        const user = await this.prisma.user.findUnique({
            where:{id: payLoad.sub}
        });
        if(!user){
            throw new UnauthorizedException('');
        }

        return {id:user.id, email:user.email}
    }
}