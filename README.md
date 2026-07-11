# 🚀 ArchiMind AI - AI-Powered Software Blueprint Generator

Transform your software project ideas into comprehensive, production-ready blueprints in seconds using IBM watsonx.ai.

![Status](https://img.shields.io/badge/Status-Live-brightgreen)
![License](https://img.shields.io/badge/License-MIT-blue)
![AI](https://img.shields.io/badge/AI-IBM%20watsonx.ai-blue)

## 🌐 **Live Demo**

- **Frontend:** https://archi-mind-ai-chi.vercel.app
- **Backend API:** https://archimind-backend.onrender.com
- **GitHub:** https://github.com/snehacat/ArchiMind-AI

---

## 📋 Overview

**ArchiMind AI** is an intelligent blueprint generation platform that uses IBM watsonx.ai to automatically create detailed software architecture documentation from simple project ideas. Generate complete technical specifications including database schemas, API designs, tech stacks, and deployment strategies in 15-25 seconds.

### ✨ Key Features

- 🤖 **AI-Powered Generation** - Powered by IBM watsonx.ai (Llama 3.3 70B Instruct)
- ⚡ **Lightning Fast** - Complete blueprints in 15-25 seconds
- 🎯 **Comprehensive Output** - 30+ blueprint sections including architecture, database, APIs, security
- 🔄 **Iterative Enhancement** - Refine blueprints with feedback loop
- 📱 **Multi-Page Interface** - Clean, professional UX with React Router
- 📊 **Real-Time Progress** - Live generation status with 6-step tracking
- 💾 **Multiple Export Formats** - README.md, Project Overview, JSON
- 🎨 **Beautiful UI** - Modern design with Tailwind CSS

---

## 🏗️ Architecture

### Frontend (React 18 + Vite)
```
frontend/
├── src/
│   ├── pages/              # Route pages
│   │   ├── Home.jsx        # Landing page
│   │   ├── Generate.jsx    # Blueprint generation
│   │   ├── Results.jsx     # Display & enhance blueprint
│   │   └── About.jsx       # About page
│   ├── components/         # Reusable components
│   │   ├── Navbar.jsx      # Navigation
│   │   ├── Hero.jsx        # Hero section
│   │   ├── HowItWorks.jsx  # Feature explanation
│   │   ├── ExampleShowcase.jsx # Example blueprints
│   │   ├── FAQ.jsx         # FAQ section
│   │   ├── InputSection.jsx # Idea input form
│   │   ├── BlueprintDisplay.jsx # Results display
│   │   ├── EnhancementModal.jsx # Enhancement feature
│   │   └── Footer.jsx      # Footer
│   └── services/
│       └── api.js          # API integration
├── package.json
└── vite.config.js
```

### Backend (Python FastAPI)
```
backend/
├── app/
│   ├── api/
│   │   └── routes.py       # API endpoints
│   ├── core/
│   │   └── config.py       # Configuration
│   ├── models/
│   │   └── schemas.py      # Pydantic models
│   ├── services/
│   │   └── watson_service.py # IBM watsonx.ai integration
│   └── utils/
│       └── logger.py       # Logging
├── main.py                 # FastAPI app entry
└── requirements.txt
```

---

## 🚀 Quick Start

### Prerequisites
- **Python 3.8+** (for backend)
- **Node.js 16+** (for frontend)
- **IBM Cloud Account** with watsonx.ai access
- **IBM API Key** and **Project ID**

### 1️⃣ Backend Setup

```bash
cd backend

# Create virtual environment
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Configure IBM credentials
cp .env.example .env
# Edit .env and add your IBM_API_KEY and IBM_PROJECT_ID

# Run backend
python main.py
# Backend runs on http://localhost:8000
```

### 2️⃣ Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Configure API URL (optional)
cp .env.example .env
# Default: http://localhost:8000/api

# Run frontend
npm run dev
# Frontend runs on http://localhost:5173
```

### 3️⃣ Access Application

Open your browser and navigate to:
```
http://localhost:5173
```

---

## 🔧 Configuration

### Backend Environment Variables

Create `backend/.env`:

```env
# IBM watsonx.ai Configuration
IBM_API_KEY=your_ibm_api_key_here
IBM_PROJECT_ID=your_project_id_here
IBM_URL=https://au-syd.ml.cloud.ibm.com
IBM_MODEL_ID=meta-llama/llama-3-3-70b-instruct

# Application Configuration
ENVIRONMENT=development
ALLOWED_ORIGINS=*
```

**Get IBM Credentials:**
1. Go to [IBM Cloud](https://cloud.ibm.com/)
2. Create API Key: IAM → API Keys → Create
3. Get Project ID: watsonx.ai → Projects → Your Project

**Available Models:**
- `meta-llama/llama-3-3-70b-instruct` (Recommended - Best quality)
- `meta-llama/llama-3-1-8b` (Faster, smaller)
- `ibm/granite-8b-code-instruct` (IBM's model, good for code)

### Frontend Environment Variables

Create `frontend/.env`:

```env
VITE_API_URL=http://localhost:8000/api
```

---

## 📡 API Endpoints

### Core Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/generate-blueprint` | Generate new blueprint |
| `GET` | `/api/generation-status` | Get real-time progress |
| `POST` | `/api/feedback` | Submit enhancement feedback |
| `GET` | `/api/feedback/stats` | Get feedback analytics |
| `GET` | `/api/health` | Health check |

### Example Request

```bash
curl -X POST http://localhost:8000/api/generate-blueprint \
  -H "Content-Type: application/json" \
  -d '{"idea": "Hospital Management System"}'
```

---

## 🎯 Features In Detail

### 1. **Blueprint Generation**
- Input any software project idea
- AI generates 30+ sections:
  - Problem Statement & Overview
  - Functional & Non-functional Requirements
  - User Roles & Features
  - Tech Stack Recommendations
  - Database Schema with Relationships
  - API Endpoints with Request/Response
  - High-level Architecture
  - Security Considerations
  - Scalability Strategy
  - Development Roadmap
  - Project Feasibility Analysis

### 2. **Enhancement System** 🆕
- **Refine Details** - Add specific requirements
- **Change Direction** - Modify tech stack/approach
- **Expand Features** - Add new functionality
- Quick suggestion buttons
- Feedback collection for AI training
- Iterative improvement workflow

### 3. **Real-Time Progress Tracking**
- 6-step generation process visualization
- Live status updates via polling
- Animated checkmarks and spinners
- Estimated completion time

### 4. **Multiple Export Formats**
- **README.md** - Complete project documentation
- **Project Overview** - Executive summary with all details
- Viewable in-browser before download
- Markdown formatted for GitHub

### 5. **Responsive Multi-Page Design**
- **Home** - Landing with features, examples, FAQ
- **Generate** - Dedicated generation interface
- **Results** - Blueprint display with enhancement
- **About** - Mission, features, tech specs

---

## 📊 Blueprint Sections Generated

| Section | Description |
|---------|-------------|
| Problem Statement | Clear definition of the problem |
| Project Overview | Solution summary |
| Functional Requirements | 6-8 specific requirements |
| Non-Functional Requirements | Performance, security, scalability |
| User Roles | 3-5 target user types |
| Core Features | 8-10 main features |
| Optional Features | 4-6 future enhancements |
| Tech Stack | Frontend, backend, database, deployment |
| Folder Structure | Complete project organization |
| Database Schema | Tables with columns & relationships |
| API Endpoints | Methods, paths, request/response |
| Architecture | High-level system design |
| IBM Cloud Services | Recommended IBM services |
| Security | Authentication, encryption, best practices |
| Scalability | Growth strategy |
| Development Roadmap | 3-phase implementation plan |
| Future Scope | 5-8 expansion ideas |
| Project Feasibility | Complexity, duration, team size, potential |

---

## 🎨 Technology Stack

### Frontend
- **React 18** - UI framework
- **Vite** - Build tool & dev server
- **React Router DOM** - Client-side routing
- **Tailwind CSS** - Styling
- **Axios** - HTTP client
- **React Icons** - Icon library

### Backend
- **FastAPI** - Python web framework
- **IBM watsonx.ai SDK** - AI integration
- **Pydantic** - Data validation
- **Python-dotenv** - Environment management
- **Uvicorn** - ASGI server

### AI Model
- **Platform:** IBM watsonx.ai (Australia Sydney)
- **Model:** Meta Llama 3.3 70B Instruct
- **Token Limit:** 3000 tokens
- **Temperature:** 0.1 (focused/deterministic)
- **Success Rate:** 85-90%

---

## 🔐 Security

- Environment-based credential management
- API key validation before requests
- CORS configuration for production
- Input validation with Pydantic
- Secure IBM watsonx.ai integration
- No client-side API key exposure

---

## 🚦 Performance

- **Generation Time:** 15-25 seconds average
- **Token Limit:** 3000 tokens (optimized prompt)
- **Success Rate:** 85-90%
- **Real-time Updates:** 500ms polling interval
- **Frontend Build:** Vite for fast HMR
- **Backend:** Async FastAPI for concurrency

---

## 📈 Feedback & Analytics

The system collects enhancement feedback to improve AI responses:

- **Feedback Types Tracked:** Refine, Change, Expand
- **Quality Ratings:** Optional 1-5 star ratings
- **Usage Patterns:** Most common enhancement requests
- **Analytics Endpoint:** `/api/feedback/stats`

Access stats:
```bash
curl http://localhost:8000/api/feedback/stats
```

---

## 🎓 Use Cases

- **Startups** - Validate ideas with complete technical specs
- **Freelancers** - Create proposals faster
- **Students** - Learn software architecture patterns
- **Enterprise** - Standardize project documentation
- **Technical Writers** - Generate documentation templates
- **Product Managers** - Communicate technical requirements
- **Dev Teams** - Kickstart projects with solid blueprints

---

## 🐛 Troubleshooting

### Backend Issues

**IBM watsonx.ai initialization failed:**
```bash
# Verify credentials
echo $IBM_API_KEY
echo $IBM_PROJECT_ID

# Check region URL matches your IBM Cloud location
# Australia: https://au-syd.ml.cloud.ibm.com
```

**Model not supported error:**
```bash
# Use one of these supported models:
# - meta-llama/llama-3-3-70b-instruct
# - meta-llama/llama-3-1-8b
# - ibm/granite-8b-code-instruct
```

### Frontend Issues

**API connection failed:**
```bash
# Check backend is running
curl http://localhost:8000/api/health

# Verify VITE_API_URL in frontend/.env
```

**Vite build errors:**
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

---

## 📝 Development

### Backend Development

```bash
# Run with auto-reload
uvicorn main:app --reload --host 0.0.0.0 --port 8000

# View API docs
http://localhost:8000/docs
```

### Frontend Development

```bash
# Run dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

---

## 🚀 Deployment

### Backend Deployment (IBM Cloud)

1. Create IBM Cloud Code Engine project
2. Set environment variables
3. Deploy with Dockerfile or buildpack

### Frontend Deployment (Netlify/Vercel)

1. Build: `npm run build`
2. Deploy `dist/` folder
3. Set `VITE_API_URL` to production backend

---

## 📄 License

MIT License - See LICENSE file for details

---

## 🤝 Contributing

Contributions welcome! Please:
1. Fork the repository
2. Create a feature branch
3. Commit changes
4. Push to branch
5. Open Pull Request

---

## 📧 Support

For issues or questions:
- Open a GitHub Issue
- Check API documentation at `/docs`
- Review `FRONTEND_STRUCTURE.md` for architecture details

---

## 🙏 Acknowledgments

- **IBM watsonx.ai** - Enterprise AI platform
- **Meta AI** - Llama 3.3 language model
- **React Team** - React framework
- **FastAPI** - Python web framework

---

## 📊 Project Status

- ✅ **Backend:** Production ready
- ✅ **Frontend:** Multi-page architecture complete
- ✅ **AI Integration:** IBM watsonx.ai optimized
- ✅ **Enhancement Feature:** Feedback loop implemented
- ✅ **Real-time Progress:** Live status tracking
- ✅ **Export Features:** Multiple download formats
- 🚧 **Future:** User authentication, blueprint history

---

**Built with ❤️ using IBM watsonx.ai**

*Transform Ideas into Production-Ready Blueprints*
