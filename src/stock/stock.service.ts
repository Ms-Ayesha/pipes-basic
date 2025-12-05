/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-return */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */
/* eslint-disable prettier/prettier */
import { Injectable, NotFoundException } from '@nestjs/common';

@Injectable()
export class StockService {
    private stock: any[] = [];

    createstock(data: any) {
        const stock = {
            id: Date.now().toString(),
            ...data
        };
        this.stock.push(stock);
        return stock;
    }

    getAll() {
        return this.stock;
    }

    getOne(id: string) {
        const product = this.stock.find(p => p.id === id);
        if (!product) {
            throw new NotFoundException('stock not found');
        }
        return product;
    }

    update(id: string, dto: any) {
        const product = this.getOne(id);
        Object.assign(product, dto);
        return product;
    }

    delete(id: string) {
        const index = this.stock.findIndex(p => p.id === id);
        if (index === -1) {
            throw new NotFoundException('stock not found');
        }
        const deleted = this.stock[index];
        this.stock.splice(index, -1);
        return deleted;
    }
}