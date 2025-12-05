/* eslint-disable prettier/prettier */
import { Controller, Get } from '@nestjs/common';
import { HelloService } from './hello.service';

@Controller('hello')
export class HelloController {

    constructor(private readonly helloservice: HelloService) { }

    @Get()
    gethello(): string {
        return this.helloservice.gethello();
    }
}
