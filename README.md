> **Labs audit status: demonstration only.** Sample exercise and heart-rate metrics; no body sensing or exercise safety assessment. Backend-free frontend simulation; separate FastAPI sample API is not wired to browser. See [audit and run instructions](docs/LABS_AUDIT.md) for tested capabilities and limitations. Historical feature descriptions below are design ambitions, not validated product claims.

# VibeFit 🧘

![React](https://img.shields.io/badge/React-18.2.0-61DAFB?style=flat-square&logo=react)
![FastAPI](https://img.shields.io/badge/FastAPI-0.104.1-009688?style=flat-square&logo=fastapi)
![Python](https://img.shields.io/badge/Python-3.11+-3776AB?style=flat-square&logo=python)
![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)

> Motion-Tracked Yoga and Fitness Trainer Dashboard

VibeFit uses AR motion tracking to provide real-time fitness guidance.

## ✨ Features

- 🎯 **AR Motion Tracking** - Real-time body position monitoring
- ✅ **Form Correction** - Instant feedback on exercise technique
- 🎨 **Personalized Workouts** - Adaptive difficulty based on performance
- 💓 **Live Metrics** - Heart rate, calories, and duration tracking
- 📊 **Progress Tracking** - Monitor form accuracy over time
- 🏆 **Goal Setting** - Custom fitness targets and achievements
- 🏋️ **Multi-exercise Support** - Yoga, HIIT, strength training, and more
- 🎮 **Gamification** - Streaks, badges, and motivation features
- 🎨 **Glassmorphism UI** - Modern fitness dashboard
- 🎤 **Voice Guidance** - Audio instructions during workouts

## 🚀 Tech Stack

### Frontend
- **React 18.2.0** - UI Framework
- **Vite 5.0.8** - Build tool
- **Framer Motion 10.16.4** - Animation library
- **Lucide React** - Icon library

### Backend
- **FastAPI 0.104.1** - Python web framework
- **Uvicorn 0.24.0** - ASGI server
- **Pydantic 2.5.0** - Data validation

## 📦 Installation

### Frontend
```bash
cd code/frontend
npm install
npm run dev
```

### Backend
```bash
cd code/backend
pip install -r requirements.txt
python main.py
```

## 🎯 Usage

1. Start a workout session
2. Follow AR-guided exercises
3. Receive real-time form feedback
4. Track progress and achievements

## 📄 License

MIT License - see LICENSE file for details

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

---

Built with ❤️ by Vitarn-HQ
