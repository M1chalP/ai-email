# AI Email Reply Generator

An intelligent email reply generator that integrates seamlessly with Gmail. This project combines a Spring Boot backend with a Chrome extension to provide AI-powered email responses using OpenAI's GPT technology.

## Features

- **Gmail Integration**: Works directly within Gmail's interface through a Chrome extension
- **AI-Powered Replies**: Generates professional, context-aware email responses using OpenAI GPT-3.5
- **Custom Instructions**: Ability to provide custom prompts to tailor the response tone and content
- **Real-time Generation**: Fast response generation with a user-friendly interface
- **Professional & Concise**: Automatically generates appropriate, business-ready email replies

## Architecture

This project consists of two main components:

### Backend (Spring Boot)
- RESTful API built with Spring Boot 3.5.6
- Java 21
- OpenAI API integration for email generation
- CORS-enabled for Chrome extension communication

### Frontend (Chrome Extension)
- Built with React 18
- Styled with Tailwind CSS
- Webpack bundling
- Manifest V3 Chrome extension

## Prerequisites

### Backend
- Java 21 or higher
- Maven 3.6+
- OpenAI API key

### Chrome Extension
- Node.js 16+ and npm
- Google Chrome browser

## Installation & Setup

### 1. Backend Setup

Clone the repository:
```bash
git clone <repository-url>
cd email
```

Create a `.env` file in the project root:
```env
OPENAI_API_KEY=your-openai-api-key-here
```

Build and run the Spring Boot application:
```bash
./mvnw clean install
./mvnw spring-boot:run
```

The backend will start on `http://localhost:8080`

### 2. Chrome Extension Setup

Navigate to the extension directory:
```bash
cd chrome-extension
```

Install dependencies:
```bash
npm install
```

Build the extension:
```bash
npm run build
```

### 3. Load Extension in Chrome

1. Open Chrome and navigate to `chrome://extensions/`
2. Enable "Developer mode" (toggle in top-right corner)
3. Click "Load unpacked"
4. Select the `chrome-extension/dist` folder
5. The extension should now appear in your Chrome toolbar

## Usage

1. **Start the Backend**: Ensure the Spring Boot application is running on port 8080
2. **Open Gmail**: Navigate to https://mail.google.com
3. **Select an Email**: Open any email you want to reply to
4. **Generate Reply**: Click the AI reply button injected by the extension
5. **Customize (Optional)**: Add custom instructions for the reply tone/content
6. **Get Response**: The AI will generate a professional reply that you can copy and use

## Configuration

### Backend Configuration (`application.properties`)
```properties
server.port=8080
openai.api.key=${OPENAI_API_KEY}
openai.model=gpt-3.5-turbo
```

### Chrome Extension Configuration
- Manifest V3 configuration in `chrome-extension/manifest.json`
- Webpack bundling configuration in `chrome-extension/webpack.config.js`
- Tailwind CSS configuration in `chrome-extension/tailwind.config.js`

## Technologies Used

### Backend
- **Spring Boot 3.5.6** - Application framework
- **Java 21** - Programming language
- **OpenAI GPT-3.5** - AI model for reply generation
- **Maven** - Build tool
- **java-dotenv** - Environment variable management

### Frontend
- **React 18** - UI library
- **Tailwind CSS 3** - Styling framework
- **Webpack 5** - Module bundler
- **Babel** - JavaScript compiler
- **Chrome Extension Manifest V3** - Extension platform

## Development

### Backend Development
```bash
# Run in development mode
./mvnw spring-boot:run

# Run tests
./mvnw test

# Package application
./mvnw package
```

### Extension Development
```bash
cd chrome-extension

# Development mode with auto-rebuild
npm run dev

# Production build
npm run build

# Clean build artifacts
npm run clean
```

## Security Notes

- **Never commit your `.env` file** - It contains sensitive API keys
- The `.gitignore` is configured to exclude `.env` files
- OpenAI API keys should be kept secure and rotated regularly
- CORS is configured to only allow specific origins (Gmail, localhost, chrome-extension)

## License

This project is available for educational and personal use.
