/* eslint-disable @typescript-eslint/no-unsafe-call */
/* eslint-disable prettier/prettier */
import { IsNotEmpty, IsString, IsNumber, Min } from 'class-validator';

export class CreateStockDto {
    @IsString()
    @IsNotEmpty()
    name: string;

    @IsNumber()
    @Min(3)
    price: number;

}