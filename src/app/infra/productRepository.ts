import Database from 'better-sqlite3';
import type { Product } from '../domain/types';

export type ProductFilters = {
    name?: string
    type?: string
    color?: string
}

export type ProductByArticleIdInput = {article_id: number};

export const createProductRepository = (dbPath: string = 'products_db.db') => {
    const db = new Database(dbPath);

    const byArticleId = db.prepare(
        'SELECT article_id, product_code, name, type, color FROM products WHERE article_id = ?'
    );

    const getProductByArticleId = (articleId: number): Product | undefined => {
        return byArticleId.get(articleId) as Product | undefined;
    };

    const searchProducts = (filters: ProductFilters): Product[] => {
        const conditions: string[] = [];
        const params: string[] = [];

        if (filters.name) {
            conditions.push('name LIKE ?');
            params.push(`%${filters.name}%`);
        }
        if (filters.type) {
            conditions.push('type = ?');
            params.push(filters.type);
        }
        if (filters.color) {
            conditions.push('color = ?');
            params.push(filters.color);
        }

        const where = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';

        return db.prepare(
            `SELECT article_id, product_code, name, type, color FROM products ${where} LIMIT 3`
        ).all(...params) as Product[];
    };

    return { getProductByArticleId, searchProducts };
};

export type IProductRepository = ReturnType<typeof createProductRepository>