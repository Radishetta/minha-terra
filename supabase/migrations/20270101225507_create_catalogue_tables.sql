CREATE TABLE categories (
    id   INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    name TEXT NOT NULL UNIQUE
);

CREATE TABLE products (
    id          INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    name        TEXT NOT NULL,
    category_id INT NOT NULL REFERENCES categories(id) ON DELETE RESTRICT,
    price       NUMERIC(10, 2) NOT NULL CHECK (price >= 0)
);

CREATE TABLE product_variants (
    id         INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    product_id INT NOT NULL REFERENCES products(id) ON DELETE RESTRICT,
    size       TEXT NOT NULL,
    color      TEXT NOT NULL,
    stock      INT NOT NULL DEFAULT 0 CHECK (stock >= 0),
    UNIQUE (product_id, size, color)
);

alter table categories       enable row level security;
alter table products         enable row level security;
alter table product_variants enable row level security;

grant select, insert, update, delete
  on categories, products, product_variants
  to authenticated;

create policy "Logged-in users manage categories"
  on categories for all to authenticated
  using (true) with check (true);

create policy "Logged-in users manage products"
  on products for all to authenticated
  using (true) with check (true);

create policy "Logged-in users manage variants"
  on product_variants for all to authenticated
  using (true) with check (true);