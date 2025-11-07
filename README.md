# Gemini AI Clone

A modern, responsive web application that replicates the Google Gemini AI interface. Built with React and Vite, this project provides an intuitive chat interface for interacting with Google's Gemini AI model.

## Features

- 🤖 **AI-Powered Conversations**: Interact with Google's Gemini 2.5 Flash model
- 💬 **Chat Interface**: Clean and modern UI similar to Google Gemini
- 📝 **Chat History**: View and access your recent conversations
- 🎨 **Responsive Design**: Works seamlessly on desktop and mobile devices
- ⚡ **Fast Performance**: Built with Vite for optimal development and build performance
- 📄 **Markdown Support**: AI responses are rendered as formatted markdown
- 🔄 **Real-time Responses**: Get instant AI-generated responses to your prompts

## Tech Stack

- **React 19** - UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Styling framework
- **Google GenAI SDK** - For Gemini AI integration
- **Unified/Remark/Rehype** - Markdown processing
- **Typed.js** - Typing animations

## Prerequisites

Before you begin, ensure you have the following installed:

- Node.js (v16 or higher)
- npm or yarn
- A Google AI API key ([Get one here](https://makersuite.google.com/app/apikey))

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd Geminiai
```

2. Install dependencies:
```bash
npm install
```

3. Set up your API key:
   - Open `src/config/gemini.jsx`
   - Replace the `apikey` constant with your Google AI API key
   - **Note**: For production, consider using environment variables instead of hardcoding the API key

4. Start the development server:
```bash
npm run dev
```

5. Open your browser and navigate to `http://localhost:5173`

## Project Structure

```
Geminiai/
├── src/
│   ├── components/
│   │   ├── Main.jsx          # Main chat interface component
│   │   └── Siderbar.jsx      # Sidebar with chat history
│   ├── config/
│   │   └── gemini.jsx        # Gemini AI configuration and API calls
│   ├── context/
│   │   └── context.jsx       # React Context for state management
│   ├── assets/               # Images and icons
│   ├── App.jsx               # Root component
│   ├── main.jsx              # Application entry point
│   └── index.css             # Global styles
├── public/                   # Static assets
├── index.html                # HTML template
├── vite.config.js            # Vite configuration
└── package.json              # Project dependencies
```

## Usage

1. **Starting a New Chat**: Click the "new chat" button in the sidebar
2. **Sending Messages**: Type your prompt in the input field and press Enter or click the send icon
3. **Viewing History**: Access your recent conversations from the sidebar
4. **Additional Features**: 
   - Use the gallery icon to attach images (UI ready, functionality can be extended)
   - Use the microphone icon for voice input (UI ready, functionality can be extended)



## Features in Detail

### Main Interface
- Welcome screen with feature highlights
- Chat interface with user and AI message bubbles
- Loading animations during AI response generation
- Auto-scrolling to latest messages

### Sidebar
- Collapsible sidebar for better screen space utilization
- Recent chat history
- Quick access to Help, Activity, and Settings (UI ready)

### AI Integration
- Uses Gemini 2.5 Flash model
- Processes markdown responses for rich text formatting
- Handles conversation context

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.


## License

This project is open source and available under the MIT License.

## Acknowledgments

- Google Gemini AI for the AI capabilities
- Vite team for the excellent build tool
- React team for the amazing framework

---

Made with ❤️ using React and Gemini AI

