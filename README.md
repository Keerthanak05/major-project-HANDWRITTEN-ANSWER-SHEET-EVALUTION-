# AutoGrade: AI-Powered Grading Assistant

This is a Next.js project created in Firebase Studio, designed to automate the grading of handwritten answer sheets using AI.

## Getting Started

To get the project up and running on your local machine, follow these steps.

### Prerequisites

- [Node.js](https://nodejs.org/) (version 18 or later recommended)
- [npm](https://www.npmjs.com/) (which comes with Node.js)

### 1. Install Dependencies

First, open your terminal in the project's root directory and install the necessary packages.

```bash
npm install
```

### 2. Set Up Environment Variables

The project uses Genkit to connect to Google's AI services. You will need to set up an environment variable with your API key.

1.  Create a new file named `.env.local` in the root of the project.
2.  Add the following line to the file, replacing `<YOUR_API_KEY>` with your actual Gemini API key:

```
GEMINI_API_KEY=<YOUR_API_KEY>
```

### 3. Run the Development Servers

This project requires two separate terminal sessions to run concurrently:

1.  **Next.js App:** This runs the main web application.
2.  **Genkit Server:** This runs the backend AI flows.

**Terminal 1: Start the Next.js App**

In your first terminal, run the following command to start the web application:

```bash
npm run dev
```

This will start the Next.js development server, and you can view the application by navigating to `http://localhost:9003` in your web browser.

**Terminal 2: Start the Genkit Server**

In a second terminal, run the following command to start the Genkit AI server:

```bash
npm run genkit:watch
```

This server handles all the AI-related tasks, like grading the answer sheets and running the chatbot. The web application will communicate with this server in the background.

With both servers running, your AutoGrade application is fully operational.
