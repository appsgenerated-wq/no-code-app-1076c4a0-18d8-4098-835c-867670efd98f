# MarsDash - Food Delivery on Mars

Welcome to MarsDash, a futuristic food delivery application powered by Manifest.

This application showcases a complete full-stack solution with a React frontend and a Manifest backend, featuring role-based access for customers and delivery rovers.

## Features

- **User Authentication**: Secure sign-up and login for customers and rovers.
- **Role-Based UI**: The dashboard dynamically changes based on whether you're a 'customer' or a 'rover'.
- **Restaurant Browsing**: Customers can browse a list of available Martian restaurants.
- **Order Management**: Customers can view their order history, and rovers can manage delivery missions.
- **Real-time Status Updates**: Track order statuses from 'placed' to 'delivered'.
- **Admin Panel**: A complete, auto-generated admin interface to manage users, restaurants, menu items, and orders.

## Getting Started

### 1. Prerequisites

- Node.js and npm/yarn installed.
- A running Manifest backend instance.

### 2. Setup

1.  **Clone the repository**
2.  **Install dependencies**:
    ```bash
    npm install
    ```
3.  **Configure Environment**: Create a `.env` file in the root and add your Manifest backend URL:
    ```
    VITE_BACKEND_URL=https://your-manifest-backend-url.com
    ```
4.  **Run the application**:
    ```bash
    npm run dev
    ```

### 3. Using the App

1.  **Access the Admin Panel**: Navigate to `[your-backend-url]/admin`.
    -   Login with `admin@manifest.build` / `admin`.
    -   **CRITICAL**: Create some `Restaurant` and `MenuItem` data. Assign menu items to restaurants.
    -   Create a 'rover' user by going to the Users tab, creating a new user, and setting their role to `rover`.

2.  **Sign Up as a Customer**: Open the app and create a new account. You will be logged in as a 'customer'.

3.  **Login as a Rover**: Log out and sign in with the 'rover' credentials you created in the admin panel.

4.  **Explore**: Experience the different dashboards and functionalities for each role.
