# MyFocus — Designing Interactive Experiences for Impact

## Project Overview
MyFocus is a portfolio-quality interactive web experience designed to support focus and intentional work through timed sessions, minimalist aesthetics, and seamlessly integrated ambient soundscapes.

The project emphasizes calm interaction, absolute minimalism, and deep-focus feedback to positively influence user productivity and effectively circumvent external distractions.

This project was created for the course **Designing Interactive Experiences for Impact**.

---

## Topic Selection
**Option 2: Design for Passion**

This project reflects a personal interest in productivity, focus, and mindful work habits. Design decisions were heavily guided by the goal of creating an experience that feels deeply intentional, aesthetically premium, and distraction-free.

---

## Key Features & Refinements
The application has recently undergone a major "Zen" architectural overhaul to maximize productivity and eliminate clutter:
- **Ultra-Minimalist Structure:** A strictly two-state interface (Setup vs Active Timer) utilizing premium deep-dark mode visuals, dynamic glassmorphism, and subtle interactive glow states.
- **Native Local Audio Engine:** Built-in seamless HTML5 audio playback bypassing network restrictions.
- **Custom Soundtrack Integration:** Users can choose from procedurally generated built-in 60-second ambient loops (Brown Noise, Rain, Fire Crackle) or uniquely upload their own local track for instant streaming.
- **Live Previews:** Instantly test and preview selected audio tracks right within the layout card before actively committing to a timer session.
- **Cinematic Timer Feedback:** Massive, high-contrast, distraction-free typography dominates the active focus state.

---

## Technologies Used
- HTML5 (semantic structure, native browser audio streaming API)
- CSS3 (Flexbox, custom CSS tokens, backdrop-filter glassmorphism, dynamic gradients, advanced spacing geometry)
- JavaScript (ES6, functional state management, `URL.createObjectURL` file handling, precision timing intervals)

---

## Responsiveness
The project dynamically scales to viewport configurations:
- Features fluid max-width constraints and meticulously calculated padding reductions (the "gab" updates) to strictly keep the interface perfectly centered on smaller laptop breakpoints without requiring vertical scrolling.

---

## Asset Credits
- **Ambient Sound (Base):**  
  Focus / ambient background audio  
  Source: https://www.youtube.com/watch?v=6OdwGfJAR1U  
  Used for educational purposes only.
- **Procedural Audio Generation:**  
  Rain, Fire, and Brown Noise algorithmic loops generated entirely locally via standard Python abstractions. 

---

## Code Attribution & AI Use Disclosure
All core HTML, CSS, and JavaScript code was initially architected and developed by **Mohamed Abuohagar**.

Some conceptual ideas, deep CSS layout spacing passes, local audio-engine pivot designs, and code structure guidance were heavily supported by discussions with **Google DeepMind's Agentic AI**.  
All code was reviewed, adapted, and tested.

No external code libraries, frameworks, or CDN libraries (e.g., Tailwind, React) were used. The core runs uniquely on 100% Vanilla modern web standards.

---

## Academic Integrity Statement
This project was completed for academic purposes and follows BCIT academic integrity guidelines. All external inspirations and assets have been properly acknowledged.

---

## Author
**Mohamed Abuohagar**  
New Media Design & Web Development  
British Columbia Institute of Technology (BCIT)
