import { IProductRepository, ProductByArticleIdInput, ProductFilters } from "./productRepository";
import { getProductByArticleIdToolSchema, searchProductsToolSchema } from "./tool_schemas";

export const createToolRegistry = (repo: IProductRepository) => ({
    getProductByArticleId: {
        schema: getProductByArticleIdToolSchema,
        execute: (input: ProductByArticleIdInput) => repo.getProductByArticleId(input.article_id),
    },
    searchProducts: {
        schema: searchProductsToolSchema,
        execute: (input: ProductFilters) => repo.searchProducts(input),
    },
});