/* eslint-disable prettier/prettier */
import { Body, Controller, Get, Param, Post, Query } from '@nestjs/common';
import { UserService } from './user.service';

@Controller('user')
export class UserController {
    constructor(private readonly userservice: UserService) { }

    @Get(':id')
    getUserById(@Param('id') id: string) {
        return this.userservice.getuserbyId(id);
    }
                                          
    @Get()
    getuserbyQuery(@Query('name') name: string,
        @Query('age') age: string) {
        return this.userservice.getuserbyQuery(name, age);
    }

    @Post()
    createuser(@Body() body: any) {
        return this.userservice.createuser(body);
    }
}

