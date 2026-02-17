# Working Hours Web Application

This is a simple web application built with **Express.js** that contains three pages:

- Home  
- Our Services  
- Contact Us  

The application is only accessible **during working hours** (Monday to Friday, 9:00 AM to 5:00 PM).

---

## 🛠 Features

- **Three pages**: Home, Our Services, Contact Us  
- **Navigation bar** on all pages for easy access  
- **Custom middleware** to restrict access outside working hours  
- **CSS styling** for a simple, clean look  
- Built with **Express.js** and **EJS template engine**  

---

Running the Application

Start the server:

node server.js

Project Structure
working-hours-app/
│
├── server.js              # Express server and routes
├── middleware/
│     └── workingHours.js  # Custom middleware to check working hours
├── public/
│     └── style.css        # CSS styling
└── views/
      ├── home.ejs
      ├── services.ejs
      └── contact.ejs



      How It Works

Middleware: workingHours.js uses JavaScript’s Date object to check the current day and hour.

Routes: Express handles /, /services, and /contact.

Templates: EJS renders HTML with a reusable navigation bar.

Static Files: CSS is served from the public folder.


Styling:

Navigation bar with hover effects

Centered content with simple layout

Light background for readability


 Author
Georgina Anne