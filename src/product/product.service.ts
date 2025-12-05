/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-return */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */
/* eslint-disable prettier/prettier */
import { Injectable, NotFoundException } from '@nestjs/common';

@Injectable()
export class ProductService {
    private products: any[] = [];

    createproduct(name: string, price: number) {
        const newProduct = {
            id: Date.now().toString(),
            name,
            price,
        };

        this.products.push(newProduct);
        return newProduct;
    }

    getAll() {
        return this.products;
    }

    getone(id: string) {
        const product = this.products.find(p => p.id === id);
        if (!product) {
            throw new NotFoundException('product not found');
        }
        return product;
    }

    update(id: string, name: string, price: number) {
        const product = this.getone(id);
        product.name = name ?? product.name;
        product.price = price ?? product.price;
        return product;
    }
    
    delete(id: string) {
        const index = this.products.findIndex(p => p.id === id);
        if (index === -1) {
            throw new NotFoundException('product not found');
        }
        const deleted = this.products[index];
        this.products.splice(index, 1);
        return deleted;
    }

}
