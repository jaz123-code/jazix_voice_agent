# AI Voice Assistant

This project is a web-based AI voice assistant that uses a React frontend and a Python Flask backend. It integrates with the Vapi AI platform to provide real-time voice conversations.

## Project Structure

-   `/frontend`: Contains the React application for the user interface.
-   `/backend`: Contains the Flask server to handle API requests.

## Getting Started

### Prerequisites

-   Node.js and npm
-   Python 3 and pip
-   A Vapi AI account and API key.

### Backend Setup

1.  **Navigate to the backend directory:**
    ```bash
    cd backend
    ```

2.  **Create a virtual environment:**
    ```bash
    python -m venv venv
    ```

3.  **Activate the virtual environment:**
    -   On macOS/Linux:
        ```bash
        source venv/bin/activate
        ```
    -   On Windows:
        ```bash
        venv\Scripts\activate
        ```

4.  **Install the required packages:**
    ```bash
    pip install -r requirements.txt
    ```

5.  **Create a `.env` file** in the `backend` directory and add your Vapi API key:
    ```
    VAPI_API_KEY=your_vapi_api_key_here
    ```

6.  **Run the Flask application:**
    ```bash
    python main.py
    ```
    The backend server will start on `http://localhost:5000`.

### Frontend Setup

1.  **Navigate to the frontend directory:**
    ```bash
    cd frontend
    ```

2.  **Install the dependencies:**
    ```bash
    npm install
    ```

3.  **Create a `.env` file** in the `frontend` directory and add the backend URL:
    ```
    VITE_BACKEND_URL=http://localhost:5000
    ```

4.  **Start the development server:**
    ```bash
    npm run dev
    ```
    The frontend application will be accessible at `http://localhost:5173` (or another port if 5173 is in use).

## Usage

Once both the backend and frontend servers are running, open your web browser and go to the frontend URL. You can then interact with the AI voice assistant through the user interface.
# jazix_voice_agent
