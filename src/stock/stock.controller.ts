/* eslint-disable @typescript-eslint/no-unsafe-return */
/* eslint-disable prettier/prettier */
import { Body, Controller, Delete, Get, Param, Post, Put } from '@nestjs/common';
import { StockService } from './stock.service';
import { CreateStockDto } from './dto/create-stock.dto';
import { UpdateStockDto } from './dto/update-stock.dto';

@Controller('stock')
export class StockController {

    constructor(private readonly stockservice: StockService) { }

    @Post()
    createstock(@Body() data: CreateStockDto) {
        return this.stockservice.createstock(data);
    }

    @Get()
    getAll() {
        return this.stockservice.getAll();
    }

    @Get(":id")
    getOne(@Param('id') id: string) {
        return this.stockservice.getOne(id);
    }

    @Put(":id")
    update(@Param('id') id: string, @Body() data: UpdateStockDto) {
        return this.stockservice.update(id, data);
    }

    @Delete(":id")
    deleted(@Param('id') id: string) {
        return this.stockservice.delete(id);
    }

}