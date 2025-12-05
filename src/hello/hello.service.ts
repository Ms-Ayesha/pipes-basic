/* eslint-disable prettier/prettier */
import { Injectable } from '@nestjs/common';

@Injectable()
export class HelloService {

    gethello():string{
        return "welcome to the NestJS !";
    }
}