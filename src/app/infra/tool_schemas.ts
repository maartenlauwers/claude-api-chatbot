import { Tool } from "@anthropic-ai/sdk/resources"

export const getProductByArticleIdToolSchema: Tool = {
  "name": "getProductByArticleId",
  "description": "Look up a single product by its exact article ID. Returns the product or nothing if no match exists.",
  "input_schema": {
    "type": "object",
    "properties": {
      "article_id": {
        "type": "integer",
        "description": "The exact article ID of the product, e.g. 108775015"
      }
    },
    "required": ["article_id"],
    "additionalProperties": false
  }
}

export const searchProductsToolSchema: Tool = {
  "name": "searchProducts",
  "description": "Search products by partial name and/or exact type and color. All filters are optional and combine with AND. Returns an array of matching products (possibly empty).",
  "input_schema": {
    "type": "object",
    "properties": {
      "name": {
        "type": "string",
        "description": "Partial product name to match, case-insensitive, e.g. 'strap' matches 'Strap top'"
      },
      "type": {
        "type": "string",
        "description": "Exact product type, e.g. 'Vest top'"
      },
      "color": {
        "type": "string",
        "description": "Exact product color, e.g. 'Black'"
      }
    },
    "additionalProperties": false
  }
}