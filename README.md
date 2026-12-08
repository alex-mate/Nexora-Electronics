# Nexora Electronics

**Technology. Simplified.**

A full-stack electronics inventory management application built with Node.js, Express, EJS, and PostgreSQL.

Nexora Electronics simulates a real-world electronics retail business, providing a responsive interface for browsing products, managing inventory, and maintaining product categories.

Developed as part of **The Odin Project — Full Stack JavaScript Curriculum**.

## Features

- Dynamic product categories
- Product catalogue and individual product pages
- Complete CRUD operations for products and categories
- Inventory and stock management
- Product availability indicators
- Relational PostgreSQL database
- Server-side validation and sanitization
- Parameterized SQL queries
- Admin password protection for update and delete operations
- Foreign key constraints preventing accidental deletion of populated categories
- Responsive design
- Reusable EJS components
- Database seeding with sample inventory

## Technology Stack

| Technology         | Purpose                       |
| ------------------ | ----------------------------- |
| Node.js            | JavaScript runtime            |
| Express.js         | Backend framework and routing |
| PostgreSQL         | Relational database           |
| node-postgres (pg) | Database connectivity         |
| EJS                | Server-side rendering         |
| HTML5              | Page structure                |
| CSS3               | Styling and responsive design |
| JavaScript         | Client-side interactions      |
| express-validator  | Validation and sanitization   |
| dotenv             | Environment configuration     |

## Database Architecture

The application uses two relational database tables:

### Categories

- id
- name
- description
- image_url

### Products

- id
- category_id
- name
- brand
- model
- description
- price
- stock_qty
- image_url
- created_at
- updated_at

The database implements a **one-to-many relationship**, where each category can contain multiple products and each product belongs to one category.

Foreign key constraints use `ON DELETE RESTRICT` to prevent the deletion of categories containing existing products.

## Project Structure

```text
nexora-electronics/
├── controllers/
│   ├── categoryController.js
│   ├── indexController.js
│   └── productController.js
├── db/
│   ├── pool.js
│   ├── populatedb.js
│   └── queries.js
├── routes/
│   ├── categoryRouter.js
│   ├── indexRouter.js
│   └── productRouter.js
├── public/
│   ├── images/
│   ├── styles.css
│   └── ui.js
├── views/
│   ├── partials/
│   ├── homepage.ejs
│   ├── category.ejs
│   ├── products.ejs
│   ├── productDetails.ejs
│   ├── newCategory.ejs
│   ├── newProduct.ejs
│   ├── updateCategories.ejs
│   ├── updateProduct.ejs
│   ├── deleteCategory.ejs
│   └── deleteProduct.ejs
├── .env.example
├── .gitignore
├── app.js
├── package.json
└── README.md
```

## Getting Started

### Prerequisites

- Node.js
- npm
- PostgreSQL

### Installation

1. Clone the repository.

2. Navigate to the project directory.

3. Install dependencies:

```bash
npm install
```

4. Create the PostgreSQL database:

```sql
CREATE DATABASE nexora_electronics;
```

5. Create a `.env` file using `.env.example` as a template:

```env
PORT=3000
DATABASE_URL=postgresql://username:password@localhost:5432/nexora_electronics
ADMIN_PASSWORD=your_admin_password
```

6. Initialize and populate the database:

```bash
npm run seed
```

Run the seed command only once on a fresh database to avoid duplicate products.

7. Start the application:

```bash
npm start
```

8. Open the application:

```text
http://localhost:3000
```

## Security and Data Integrity

The application uses several mechanisms to protect data and maintain database integrity:

- Parameterized SQL queries
- Server-side input validation
- Environment variables for sensitive configuration
- Admin password verification for destructive actions
- Database-level constraints
- Foreign key relationship enforcement

The shared administrator password is an educational implementation rather than a complete production authentication system.

## Learning Outcomes

This project demonstrates practical experience with:

- Full-stack application development
- Express routing and middleware
- Server-side rendering with EJS
- Relational database design
- PostgreSQL integration
- SQL queries and CRUD operations
- Asynchronous JavaScript
- Form handling and validation
- Error handling
- Separation of application responsibilities
- Responsive interface development

## Live Demo

[Live Demo](https://nexora-electronics-1.onrender.com/)

## Author

**Alex Mate — Mate Code Studio**

Website: [matecodestudio.com](https://matecodestudio.com)

## Acknowledgements

Developed as part of [The Odin Project](https://www.theodinproject.com/), an open-source full-stack web development curriculum.

Nexora Electronics is a fictional retail brand. Product names and sample inventory are used for demonstration purposes.
