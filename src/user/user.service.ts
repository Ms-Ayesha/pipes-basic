/* eslint-disable @typescript-eslint/no-unsafe-assignment */
/* eslint-disable prettier/prettier */
import { Injectable } from '@nestjs/common';

@Injectable()
export class UserService {
    getuserbyId(id: string) {
        return {
            message: "user fetched successfully",
            id
        };
    }

    getuserbyQuery(name: string, age: string) {
        return {
            message: "query recieved",
            name,
            age
        };
    }

    createuser(body: any) {
        return {
            message: "user data recieved",
            data: body,
        };
    }

}