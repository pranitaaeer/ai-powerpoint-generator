# SlideCraft AI – AI PowerPoint Generator

An AI-powered presentation generator that transforms any topic into a structured PowerPoint presentation using Google Gemini AI. Generate professional `.pptx` presentations by entering a topic, selecting the number of slides, choosing an audience, and picking a presentation theme.

## Features

- **AI-Powered Content Generation:** Uses Google Gemini AI to generate presentation content.
- **Custom Slide Count:** Generate presentations with 3 to 15 slides.
- **Audience Selection:** Customize content for different audiences.
- **Multiple Themes:** Choose from four presentation themes:
  - Corporate
  - Minimal
  - Dark
  - Elegant
- **PowerPoint Export:** Download generated presentations in `.pptx` format.
- **Speaker Notes:** Automatically includes speaker notes in generated slides.
- **Input Validation:** Validates user input before generating presentations.
- **Responsive Interface:** Built with React and Tailwind CSS.

## Tech Stack

### Frontend
- React.js
- TypeScript
- Vite
- Tailwind CSS
- Axios
- Lucide React

### Backend
- Python
- FastAPI
- Google Gemini API (`google-genai`)
- python-pptx
- Pydantic

## Project Structure

```text
ai-powerpoint-generator/
│
├── backend/
│   ├── main.py
│   ├── ai_generator.py
│   ├── ppt_generator.py
│   ├── requirements.txt
│   └── .env
│
├── frontend-ts/
│   ├── src/
│   │   ├── components/
│   │   │   ├── generator/
│   │   │   └── layout/
│   │   ├── services/
│   │   ├── types/
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── package.json
│   └── vite.config.ts
│
└── README.md
```

## Getting Started

Follow these steps to run the project locally.

### 1. Clone the Repository

```bash
git clone https://github.com/pranitaaeer/ai-powerpoint-generator.git
cd ai-powerpoint-generator
```

### 2. Backend Setup

Navigate to the backend directory:

```bash
cd backend
```

Create and activate a virtual environment:

```bash
python -m venv venv
```

**Windows:**

```bash
venv\Scripts\activate
```

Install the required dependencies:

```bash
pip install -r requirements.txt
```

Create a `.env` file inside the `backend` directory:

```env
GEMINI_API_KEY=your_gemini_api_key
GEMINI_MODEL=gemini-2.5-flash
```

Start the FastAPI server:

```bash
uvicorn main:app --reload
```

Backend will run at:

```text
http://127.0.0.1:8000
```

API documentation:

```text
http://127.0.0.1:8000/docs
```

### 3. Frontend Setup

Open a new terminal and navigate to the frontend directory:

```bash
cd frontend-ts
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Frontend will run at:

```text
http://localhost:5173
```

## API Endpoint

### Generate Presentation

**Endpoint:** `POST /api/generate`

**Request Body:**

```json
{
  "topic": "Artificial Intelligence",
  "slide_count": 8,
  "audience": "College Students",
  "theme": "corporate"
}
```

**Supported Themes:**

`corporate`, `minimal`, `dark`, `elegant`

**Response:** A downloadable PowerPoint (`.pptx`) file.

## How It Works

1. Enter the presentation topic.
2. Select the desired number of slides.
3. Choose the target audience.
4. Select a presentation theme.
5. Click the Generate button.
6. Gemini AI generates structured presentation content.
7. FastAPI processes the generated content.
8. python-pptx creates the PowerPoint file.
9. Download your generated presentation.

## Environment Variables

| Variable | Description |
|---|---|
| `GEMINI_API_KEY` | Your Google Gemini API key |
| `GEMINI_MODEL` | Gemini model used for content generation |

**Important:** Never commit your `.env` file or expose your API key publicly. Add `.env` and virtual environment folders to `.gitignore`.

## Future Improvements

- Presentation preview before downloading.
- Save and manage previously generated presentations.
- Regenerate individual slides.
- Add more customizable presentation templates.
- User authentication and presentation history.
- Cloud storage and deployment.

## Author

**Pranita Aeer**

- [LinkedIn](https://www.linkedin.com/in/pranitaaeer/)
- [GitHub](https://github.com/pranitaaeer/)
- [Portfolio](https://my-portfolio-navy-theta-70.vercel.app/)

---

⭐ If you find this project useful, consider giving it a star!