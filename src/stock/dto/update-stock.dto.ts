/* eslint-disable @typescript-eslint/no-unsafe-call */
/* eslint-disable prettier/prettier */
import { IsString, IsNumber, Min, IsOptional } from 'class-validator';

export class UpdateStockDto {
    @IsString()
    @IsOptional()
    name?: string;

    @IsNumber()
    @Min(3)
    @IsOptional()
    price?: number;

}