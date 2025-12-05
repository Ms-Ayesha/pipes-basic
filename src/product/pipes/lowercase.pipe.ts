/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-return */
/* eslint-disable prettier/prettier */
import { PipeTransform, Injectable, BadRequestException } from '@nestjs/common';

@Injectable()
export class LowercaseNamePipe implements PipeTransform {
    transform(value: any) {
        if (typeof value !== 'string') {
            throw new BadRequestException('Name must be a string');
        }
        return value.trim().toLowerCase();
    }
}

export class UppercaseNamePipe implements PipeTransform {
    transform(value: any) {
        if (typeof value !== 'string') {
            throw new BadRequestException('name must be a string');
        }
        return value.trim().toUpperCase();
    }
}


export class ValidateNamePipe implements PipeTransform {
    transform(value: any) {
        if (value.length < 3) {
            throw new Error('name must be at least 3 characters long');
        }
        return value;
    }

}

export class ValidatePasswordPipe implements PipeTransform {
    transform(value: any) {
        if (value.length < 6)
            throw new Error('Password must be at least 6 characters long');
        return value;
    }
}