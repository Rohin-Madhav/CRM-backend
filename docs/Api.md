# 📘 CRM API Documentation

## Base URL


---

## 1. Register User
**POST** `/register`

### Request Body
```json
{
  "username": "rohin",
  "email": "rohin@example.com",
  "password": "mypassword123"
}

{
  "message": "User registered successfully"
}
## 1. Register User
**POST** `/login`


{
  "email": "rohin@example.com",
  "password": "mypassword123"
}

{
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIs..."
}

## 1. customers list
**GEt** `/customers`

Authorization: Bearer <your_token_here>

[
  {
    "_id": "66e97a3b21f4...",
    "username": "rohin",
    "email": "rohin@example.com",
    "role": "customer"
  }
]

## 1. Update cases
**PATCH** `/cases/:id`

Authorization: Bearer <your_token_here>

{
  "username": "updatedName",
  "email": "updated@example.com"
}

{
  "message": "Customer updated successfully"
}
## 1. delete cases
**DELETE** `/delcases/:id`


Authorization: Bearer <your_token_here>

{
  "message": "Customer deleted successfully"
}

Authorization: Bearer <token>
