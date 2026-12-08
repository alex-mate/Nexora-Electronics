require("dotenv").config();
const { Client } = require("pg");

const SQL = `
CREATE TABLE IF NOT EXISTS categories(
id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
name VARCHAR (100) NOT NULL UNIQUE,
description TEXT ,
image_url TEXT 
);

CREATE TABLE IF NOT EXISTS products(
id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
category_id INTEGER NOT NULL REFERENCES categories(id) ON DELETE RESTRICT,
name VARCHAR (150) NOT NULL,
brand VARCHAR (100) NOT NULL,
model VARCHAR (100) ,
description TEXT ,
price NUMERIC (10,2) NOT NULL CHECK(price>=0),
stock_qty INTEGER NOT NULL DEFAULT 0 CHECK(stock_qty>=0),
image_url TEXT ,
created_at TIMESTAMP DEFAULT NOW(),
updated_at TIMESTAMP DEFAULT NOW()
);

INSERT INTO categories (name, description)
VALUES
    ('Laptops', 'Laptops for work, gaming and everyday use.'),
    ('Smartphones', 'Discover the latest mobile technology.'),
    ('Tablets', 'Portable devices for productivity and entertainment.'),
    ('Monitors', 'High-quality displays for every workspace.'),
    ('Computer Components', 'Upgrade your computer with powerful hardware.'),
    ('Accessories', 'Essential accessories for your electronic devices.')
ON CONFLICT (name) DO NOTHING;

INSERT INTO products
    (category_id, name, brand, model, description, price, stock_qty)
VALUES
    -- Laptops
    (
        (SELECT id FROM categories WHERE name = 'Laptops'),
        'Vivobook S16 OLED', 'ASUS', 'S16',
        'Powerful everyday laptop with an OLED display.',
        899.99, 15
    ),
    (
        (SELECT id FROM categories WHERE name = 'Laptops'),
        'MacBook Air', 'Apple', 'M4',
        'Lightweight laptop for everyday productivity.',
        999.99, 12
    ),
    (
        (SELECT id FROM categories WHERE name = 'Laptops'),
        'Legion 5', 'Lenovo', 'Legion 5',
        'High-performance gaming laptop.',
        1299.99, 8
    ),

    -- Smartphones
    (
        (SELECT id FROM categories WHERE name = 'Smartphones'),
        'iPhone 16 Pro', 'Apple', '16 Pro',
        'Premium smartphone with advanced camera technology.',
        999.99, 20
    ),
    (
        (SELECT id FROM categories WHERE name = 'Smartphones'),
        'Galaxy S25 Ultra', 'Samsung', 'S25 Ultra',
        'Flagship smartphone with a large display.',
        1199.99, 14
    ),
    (
        (SELECT id FROM categories WHERE name = 'Smartphones'),
        'Pixel 9 Pro', 'Google', '9 Pro',
        'Smartphone designed for photography and productivity.',
        899.99, 10
    ),

    -- Tablets
    (
        (SELECT id FROM categories WHERE name = 'Tablets'),
        'iPad Air', 'Apple', 'Air',
        'Versatile tablet for work and entertainment.',
        599.99, 18
    ),
    (
        (SELECT id FROM categories WHERE name = 'Tablets'),
        'Galaxy Tab S10 Ultra', 'Samsung', 'S10 Ultra',
        'Premium tablet with a large display.',
        999.99, 7
    ),
    (
        (SELECT id FROM categories WHERE name = 'Tablets'),
        'Lenovo Tab Plus', 'Lenovo', 'Tab Plus',
        'Multimedia tablet for everyday entertainment.',
        249.99, 22
    ),

    -- Monitors
    (
        (SELECT id FROM categories WHERE name = 'Monitors'),
        'Odyssey G9', 'Samsung', 'G9',
        'Ultrawide curved gaming monitor.',
        1099.99, 5
    ),
    (
        (SELECT id FROM categories WHERE name = 'Monitors'),
        'UltraGear', 'LG', '27GP850',
        'Gaming monitor with smooth motion performance.',
        329.99, 12
    ),
    (
        (SELECT id FROM categories WHERE name = 'Monitors'),
        'UltraSharp', 'Dell', 'U2723QE',
        'Professional monitor for productivity.',
        499.99, 9
    ),

    -- Computer Components
    (
        (SELECT id FROM categories WHERE name = 'Computer Components'),
        'GeForce RTX 5090', 'NVIDIA', 'RTX 5090',
        'High-performance graphics card.',
        1999.99, 3
    ),
    (
        (SELECT id FROM categories WHERE name = 'Computer Components'),
        'Ryzen 7 9800X3D', 'AMD', '9800X3D',
        'Desktop processor designed for gaming.',
        449.99, 16
    ),
    (
        (SELECT id FROM categories WHERE name = 'Computer Components'),
        '990 PRO 2TB', 'Samsung', '990 PRO',
        'High-speed NVMe solid-state drive.',
        169.99, 25
    ),

    -- Accessories
    (
        (SELECT id FROM categories WHERE name = 'Accessories'),
        'MX Master 3S', 'Logitech', 'MX Master 3S',
        'Wireless mouse designed for productivity.',
        89.99, 30
    ),
    (
        (SELECT id FROM categories WHERE name = 'Accessories'),
        'Keychron K2', 'Keychron', 'K2',
        'Wireless mechanical keyboard.',
        79.99, 0
    ),
    (
        (SELECT id FROM categories WHERE name = 'Accessories'),
        'WH-1000XM5', 'Sony', 'XM5',
        'Wireless noise-cancelling headphones.',
        299.99, 11
    );
`;

async function main(){
    console.log("seeding...");
    const client = new Client({
        connectionString: process.env.DATABASE_URL,
    });

    await client.connect();
    await client.query(SQL);
    await client.end();
    console.log("done")
}

main();



