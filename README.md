# E-Commerce Backend API

This project is a Node.js backend application for a simple e-commerce system.
It demonstrates how to build REST APIs using Express.js with a clean modular structure including routes, controllers, and data layers.

The application allows management of products, categories, and orders, and includes basic validations and stock handling during order creation.

---

# Technologies Used

* Node.js
* Express.js
* JavaScript
* REST APIs
* JSON (Array based data storage)

---

# Project Structure

```
training_node.js2
│
├── app.js
│
├── controllers
│   ├── productController.js
│   ├── categoryController.js
│   └── orderController.js
│
├── routes
│   ├── productRoutes.js
│   ├── categoryRoutes.js
│   └── orderRoutes.js
│
├── data
│   ├── products.js
│   ├── categories.js
│   └── orders.js
│
└── package.json
```

---

# Features

* View all products
* Add new products
* Update existing products
* Delete products
* Manage product categories
* Create orders
* Validate product availability
* Automatically calculate order total price
* Reduce stock after successful order

---

# API Endpoints

## Product APIs

| Method | Endpoint      | Description      |
| ------ | ------------- | ---------------- |
| GET    | /products     | Get all products |
| POST   | /products     | Add new product  |
| PUT    | /products/:id | Update product   |
| DELETE | /products/:id | Delete product   |

---

## Category APIs

| Method | Endpoint    | Description         |
| ------ | ----------- | ------------------- |
| GET    | /categories | Get all categories  |
| POST   | /categories | Create new category |

---

## Order APIs

| Method | Endpoint | Description      |
| ------ | -------- | ---------------- |
| GET    | /orders  | Get all orders   |
| POST   | /orders  | Create new order |

---

# Example Request

### Create Order

```
POST /orders
```

Request Body:

```json
{
  "productId": 1,
  "quantity": 2
}
```

Response:

```json
{
  "id": 171234567,
  "productId": 1,
  "quantity": 2,
  "totalPrice": 40000
}
```

---

# How to Run the Project

### Install Dependencies

```
npm install
```

### Start the Server

```
node app.js
```

Server will run at:

```
http://localhost:5000
```

---

# Testing APIs

You can test the APIs using:

* Postman
* Thunder Client
* cURL

Example:

```
GET http://localhost:5000/products
```

---

# Learning Outcome

Through this project, I learned how to build RESTful APIs using Express.js, structure backend applications using controllers and routes, and implement basic validation, error handling, and order processing logic for an e-commerce system.
