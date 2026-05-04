FoundIt - Lost & Found Management System

A full-stack web application designed for communities and campuses to manage lost and found items efficiently.

🚀 Features
User Authentication: Secure JWT-based login and registration.
Item Posting: Create lost or found reports with images and locations.
Search & Filter: Find items by title, category, or type (Lost/Found).
Personal Dashboard: Manage and resolve your own posts.
Responsive Design: Optimized for mobile and desktop using Tailwind CSS.
🛠️ Installation & Setup
1. Prerequisites
Node.js (v18 or higher recommended)
NPM (comes with Node.js)
MongoDB Atlas account (or local MongoDB instance)
2. Clone the Project
git clone <your-repository-url>
cd foundit-app
3. Install Dependencies

Install both frontend and backend dependencies:

npm install
4. Environment Variables

Create a .env file in the root directory and add the following:

MONGODB_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_super_secret_key
PORT=3000
NODE_ENV=development
🍃 Connecting to MongoDB Atlas
Sign in to https://www.mongodb.com/cloud/atlas
Create a Cluster (Free tier works perfectly)
Database Access: Create a database user with a username and password
Network Access: Add 0.0.0.0/0 to the IP Access List (allows connections from anywhere)
Get Connection String:
Click Connect on your Cluster
Choose Connect your application
Copy the Connection String (SRV)
Update .env: Replace your_mongodb_atlas_connection_string in your .env file with the string you copied

CRITICAL: In the string, locate the segment:

mongodb+srv://<username>:<password>@cluster0.abcde.mongodb.net/...
Specific Action: Manually delete the text <password> (including the brackets) and type your actual database user password in its place

Example: If your password is MySecret123, it should look like:

...username:MySecret123@cluster0...
🏃 How to Run
Development Mode

Runs the backend server and the Vite frontend simultaneously:

npm run dev

The application will be available at:

http://localhost:3000
Building for Production
Build the frontend:
npm run build
Start the production server:
npm start
🏗️ Project Structure
/src: React frontend (pages, components, context)
/server: Express.js backend (models, routes, controllers)
/public: Static assets
server.ts: Main entry point that integrates Vite middleware with Express
