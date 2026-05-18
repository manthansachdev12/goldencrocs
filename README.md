# AI-Powered E-commerce Customer Support Chatbot

This project implements a complete system for an AI-powered e-commerce customer support chatbot.

## 1. System Architecture Diagram

```mermaid
graph TD
    User((User)) -->|React App| FE[Frontend - React/Vite]
    FE -->|REST API| BE[Express Backend]
    
    subgraph AI Layer
        FE --> ID[Intent Detector - Gemini]
        ID -->|Response Generation| Gemini[Gemini API]
    end
    
    subgraph Logic & Memory
        BE --> AR[Action Router]
        FE --> Mem[Memory Manager - React State]
        AR --> DB[(Mock Database)]
    end

    subgraph Service Layer
        AR --> OS[Order Service]
        AR --> PS[Product Service]
        AR --> RS[Returns Service]
        AR --> HS[Human Escalation Service]
    end
```

## 2. Component Breakdown

- **Frontend (React + Vite):** Handles the chat UI, maintains conversation state, and calls the Gemini API for intent detection and response generation.
- **Backend (Express):** Provides REST APIs for business data (Orders, Products) and handles persistent actions like creating support tickets.
- **AI Layer (Gemini):** Performs intent classification and entity extraction (e.g., extracting Order IDs) and generates natural language responses.
- **Action Router:** Logic that maps detected intents to specific API calls or backend services.

## 3. Backend Design (REST API)

| Endpoint | Method | Description |
| :--- | :--- | :--- |
| `/api/products` | GET | Returns a list of available products. |
| `/api/orders/:id` | GET | Returns status and details for a specific order ID. |
| `/api/returns` | POST | Submits a return request for an order. |
| `/api/support-ticket` | POST | Creates a support ticket for human escalation. |

## 4. AI Intent Detection Design

We use a **System Prompt** to guide Gemini in categorizing user input:

**Intents:**
- `product_query`
- `track_order`
- `return_request`
- `cancel_order`
- `general_support`
- `human_handoff`

**Example Prompt:**
> "Analyze the user's message and categorize it into one of the following intents: [list of intents]. Extract entities like 'order_id' or 'product_name'. Return ONLY a JSON object."

## 5. Memory Architecture

The chatbot maintains context by passing the last few messages of the conversation history back to the Gemini model with every new request. This allows the model to understand follow-up questions like "Where is it?" after asking "Where is my order?".

## 6. Database Schema (PostgreSQL Design)

```sql
-- Users
CREATE TABLE users (id SERIAL PRIMARY KEY, email TEXT, name TEXT);

-- Products
CREATE TABLE products (id SERIAL PRIMARY KEY, name TEXT, description TEXT, price DECIMAL, stock INT);

-- Orders
CREATE TABLE orders (
    id VARCHAR(50) PRIMARY KEY, 
    user_id INT REFERENCES users(id), 
    status VARCHAR(50), 
    total DECIMAL,
    created_at TIMESTAMP
);

-- Support Tickets
CREATE TABLE support_tickets (
    id SERIAL PRIMARY KEY,
    subject VARCHAR(255),
    message TEXT,
    history JSONB,
    status VARCHAR(20),
    created_at TIMESTAMP
);
```

## 7. Scalability & AI Enhancements

- **Scalability:** Use Redis for session caching, Celery for background tasks (like sending emails), and Load Balancers for the API.
- **RAG (Retrieval Augmented Generation):** Use a Vector Database (e.g., Pinecone) to store product documentation and use semantic search to provide more accurate product answers.
- **Sentiment Analysis:** Monitor user sentiment to trigger human escalation automatically if the user becomes frustrated.
