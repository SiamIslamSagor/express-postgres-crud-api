import pool from "../config/db.js";

const createUserTable = async () => {
  const queryText = `
            CREATE TABLE IF NOT EXISTS users (
                id SERIAL PRIMARY KEY,
                name VARCHAR(255) NOT NULL,
                email VARCHAR(255) NOT NULL UNIQUE,
                password VARCHAR(255) NOT NULL,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            );
        `;

  try {
    console.log("Attempting to create user table...");
    const result = await pool.query(queryText);
    console.log("User table created successfully"); 
  } catch (error) {
    console.error("Error creating user table", error); 
  }
};

export default createUserTable;
