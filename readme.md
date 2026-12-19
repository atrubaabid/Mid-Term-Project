# User Enquiry Management System – Backend

## Overview

This is the backend of the User Enquiry Management System. It is built using Node.js, Express.js, and MongoDB. It provides REST APIs to perform CRUD operations on user enquiries.

## Technologies Used

| Technology | Purpose                        |
| ---------- | ------------------------------ |
| Node.js    | JavaScript runtime environment |
| Express.js | Backend framework              |
| MongoDB    | Database                       |
| Mongoose   | MongoDB object modeling        |

## Features

- Connect with MongoDB database.
- Insert new enquiries.
- View all enquiries.
- Delete an enquiry.
- View a single enquiry.
- Update an existing enquiry.

## API Routes

| Method | API Endpoint                | Purpose              |
| ------ | --------------------------- | -------------------- |
| POST   | `/api/user/data/insert`     | Insert a new enquiry |
| GET    | `/api/user/data/view`       | Get all enquiries    |
| DELETE | `/api/user/data/delete/:id` | Delete an enquiry    |
| GET    | `/api/user/data/single/:id` | Get a single enquiry |
| PUT    | `/api/user/data/update/:id` | Update an enquiry    |

# Project Summary

This backend handles all enquiry-related operations using Express.js and Mongoose. It provides REST APIs to insert, view, delete and update enquiry records stored in MongoDB. It communicates with the React frontend through Axios API requests.
