# AI Virtual Try-On

Welcome to the AI Virtual Try-On application! This project leverages the power of Google's Gemini generative AI to allow users to virtually "try on" clothing. Users can upload a photo of a person and an image of a clothing item, and the AI will generate a new image showing the person wearing the garment.

![AI Virtual Try-On Screenshot](https://storage.googleapis.com/aistudio-o-images/project_screenshots/ai_virtual_try_on.png)

## ✨ Features

- **Dual Image Upload:** Separate, easy-to-use uploaders for the person and the clothing item.
- **Drag & Drop Support:** Conveniently drag and drop image files directly into the uploaders.
- **Real-time Previews:** Instantly see the images you've selected.
- **Customizable Prompts:** Refine the AI's output with specific instructions (e.g., "make the shirt a bit longer," "ensure a snug fit").
- **AI-Powered Generation:** Utilizes the `gemini-2.5-flash-image-preview` model to understand the content of multiple images and text to generate a realistic result.
- **Loading & Error States:** A polished user experience with clear loading indicators and helpful error messages.
- **Responsive Design:** A clean, modern UI built with Tailwind CSS that works seamlessly across desktop and mobile devices.

## 🛠️ Tech Stack

- **Frontend:** [React](https://reactjs.org/) with [TypeScript](https://www.typescriptlang.org/)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **Generative AI:** [Google Gemini API](https://ai.google.dev/) (`@google/genai` SDK)

## 🚀 How It Works

The application captures three pieces of input from the user:
1.  An image of a person.
2.  An image of a clothing item.
3.  A text prompt (optional, with a sensible default).

These inputs are combined into a single multimodal request sent to the Gemini API. The `gemini-2.5-flash-image-preview` model is specifically designed for tasks like this, where it can "see" and understand the content of multiple images and follow text instructions.

The model processes the request and generates a new image as its primary output. This image is then received by the application, converted into a displayable format, and presented to the user.

## ⚙️ Getting Started

### Prerequisites

- A modern web browser.
- A **Google Gemini API Key**. You can obtain one from [Google AI Studio](https://aistudio.google.com/).

### Running the Application

This project is designed to run in an environment where the Gemini API key is securely managed as an environment variable.

1.  **Set up the API Key:**
    Ensure that your environment has the `API_KEY` variable set to your Google Gemini API key.

    ```bash
    export API_KEY="YOUR_GEMINI_API_KEY"
    ```

2.  **Open the Application:**
    Simply open the `index.html` file in your web browser. The application will automatically initialize and be ready for use. All dependencies are loaded via an import map from a CDN, so no local installation is required.

## 📁 File Structure

```
.
├── index.html                # The main HTML entry point
├── index.tsx                 # React application entry point
├── App.tsx                   # Main application component, manages state and logic
├── metadata.json             # Application metadata
├── README.md                 # This file
├── components/
│   ├── Header.tsx            # The top navigation header
│   ├── IconComponents.tsx    # SVG icon components
│   ├── ImageUploader.tsx     # Component for uploading/previewing images
│   └── ResultDisplay.tsx     # Component to show the generated image or loading/error states
└── services/
    └── geminiService.ts      # Logic for interacting with the Gemini API
```

## 📄 License

This project is for demonstration purposes. Please refer to the terms of service for the Google Gemini API when using it.
