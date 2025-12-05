/* eslint-disable @typescript-eslint/no-unsafe-return */
/* eslint-disable prettier/prettier */
import { Body, Controller, Delete, Get, Param, ParseIntPipe, Post, Put } from '@nestjs/common';
import { ProductService } from './product.service';
import { UppercaseNamePipe } from './pipes/lowercase.pipe';

@Controller('product')
export class ProductController {
    constructor(private readonly productServce: ProductService) { }

    @Post()
    create(@Body('name', UppercaseNamePipe) name: string,
        @Body('price', ParseIntPipe) price: number) {
        return this.productServce.createproduct(name, price);
    }

    @Get()
    getAll() {
        return this.productServce.getAll();
    }

    @Get(':id')
    getone(@Param('id') id: string) {
        return this.productServce.getone(id);
    }

    @Put(':id')
    update(@Param('id') id: string, @Body('name') name: string, @Body('price') price: number) {
        return this.productServce.update(id, name, price);
    }

    @Delete(':id')
    delete(@Param('id') id: string) {
        return this.productServce.delete(id);
    }
}
