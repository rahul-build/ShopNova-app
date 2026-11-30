
from fastapi import APIRouter, HTTPException, status

from app.database import get_db_connection
from app.schemas import ProductCreate, ProductUpdate

router = APIRouter()


@router.post("/products", status_code=status.HTTP_201_CREATED)
def create_product(product: ProductCreate):
    with get_db_connection() as conn:
        row = conn.execute(
            """
            INSERT INTO products (name, description, price)
            VALUES (%s, %s, %s)
            RETURNING id, name, description, price, created_at
            """,
            (product.name, product.description, product.price)
        ).fetchone()

    return dict(zip(
        ["id", "name", "description", "price", "created_at"],
        row
    ))


@router.get("/products")
def get_products():
    with get_db_connection() as conn:
        rows = conn.execute(
            """
            SELECT id, name, description, price, created_at
            FROM products
            ORDER BY id
            """
        ).fetchall()

    return [
        dict(zip(
            ["id", "name", "description", "price", "created_at"],
            row
        ))
        for row in rows
    ]


@router.get("/products/{product_id}")
def get_product(product_id: int):
    with get_db_connection() as conn:
        row = conn.execute(
            """
            SELECT id, name, description, price, created_at
            FROM products
            WHERE id = %s
            """,
            (product_id,)
        ).fetchone()

    if row is None:
        raise HTTPException(status_code=404, detail="Product not found")

    return dict(zip(
        ["id", "name", "description", "price", "created_at"],
        row
    ))


@router.put("/products/{product_id}")
def update_product(product_id: int, product: ProductUpdate):
    with get_db_connection() as conn:
        row = conn.execute(
            """
            UPDATE products
            SET name = %s, description = %s, price = %s
            WHERE id = %s
            RETURNING id, name, description, price, created_at
            """,
            (product.name, product.description, product.price, product_id)
        ).fetchone()

    if row is None:
        raise HTTPException(status_code=404, detail="Product not found")

    return dict(zip(
        ["id", "name", "description", "price", "created_at"],
        row
    ))


@router.delete("/products/{product_id}")
def delete_product(product_id: int):
    with get_db_connection() as conn:
        row = conn.execute(
            """
            DELETE FROM products
            WHERE id = %s
            RETURNING id
            """,
            (product_id,)
        ).fetchone()

    if row is None:
        raise HTTPException(status_code=404, detail="Product not found")

    return {"message": "Product deleted", "id": row[0]}
