# 🎛️ Dual Audio Controller

A modern web application for routing audio from multiple applications to separate output devices with **real-time monitoring, control, and audio metering**.

**GitHub Description:**  
> Route and monitor audio from different apps to multiple output devices in real-time with a sleek, dark-themed interface.

---

## ✨ Features

- 🎵 **Multi-Source Audio Management** – Monitor audio from Chrome, Edge, Spotify, Discord, and more  
- 🎧 **Multiple Output Devices** – Route audio to headphones, speakers, monitors, etc.  
- 📊 **Real-Time Audio Levels** – Live visual metering for all audio sources  
- 🎨 **Beautiful UI** – Modern gradient design with animated backgrounds  
- ⚡ **Quick Presets** – Pre-configured routing setups (Gaming, Work, Music Focus, Streaming)  
- 🌙 **Dark Theme** – Eye-friendly interface optimized for long usage  

---

## 🏗️ Tech Stack

- **Frontend:** React 18  
- **Type Safety:** TypeScript  
- **Build Tool:** Vite  
- **Styling:** Tailwind CSS  
- **UI Components:** shadcn/ui  
- **Icons:** Lucide React  

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm installed 
### Installation

```bash
# Clone the repository
git clone <YOUR_GIT_URL>

# Navigate to project folder
cd <YOUR_PROJECT_NAME>

# Install dependencies
npm install

# Start development server
npm run dev
```

Open the app at `http://localhost:5173`

---

## 🛠️ Usage

1. **Toggle System Active** – Enable/disable audio routing with the header switch  
2. **Monitor Audio Sources** – View active applications and their audio levels  
3. **Manage Output Devices** – Connect/disconnect output devices  
4. **Apply Presets** – Use quick preset buttons for common setups  
5. **View Audio Levels** – Monitor all outputs in real-time  

---

## 📁 Project Structure

```
src/
├── components/
│   ├── AudioMeter.tsx      # Audio level visualization
│   ├── AudioSource.tsx     # Audio source management
│   ├── OutputDevice.tsx    # Output device controls
│   └── ui/                 # shadcn/ui components
├── pages/
│   └── Index.tsx           # Main application page
├── index.css               # Global styles and theme
└── main.tsx                # Application entry point
```

---

## 🛠️ Development Notes

- **Tailwind CSS** – Styling with audio-themed tokens  
- **Component-based Architecture** – Modular and maintainable  
- **TypeScript** – Type-safe development  
- **React Hooks** – Efficient state management  

---

