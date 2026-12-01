# ECOBRAND — Interactive Presentation Deck

> A browser-native, zero-build presentation application exploring **Green Branding & Consumer Buying Behaviour** with interactive decision maps, animated metrics, speaker notes, and dual dark/light themes.

---

## Highlights

- **11-Slide Interactive Deck**: Opens on a Hub Menu welcome dashboard (`Slide 1`) allowing non-linear jumps straight to any section, or linear presentation flow from `Slide 2` through `Slide 11`.
- **Interactive Consumer Journey (`Slide 6`)**: Clickable 4-stage roadmap (`Discovery & Trigger` → `Authenticity Audit` → `Premium Assessment` → `Advocacy & Loop`) that dynamically updates the driver card, summary, and bullet insights.
- **Animated Visuals & Meters**:
  - **Slide 7**: Animated ROI & consumer loyalty counters (`65%`, `35%`) alongside SVG market growth visuals.
  - **Slide 9**: Dynamic friction/threat meter bars triggered automatically on slide entry.
- **Integrated Speaker Notes Drawer**: Slide-synced presenter notes panel (`S` shortcut or notes toggle button).
- **Zero-Dependency Static Server (`serve.js`)**: Pure Node.js HTTP server with MIME-type handling and SPA fallback.

---

## Slide Map

| Slide | Topic | Interactive Feature |
| :--- | :--- | :--- |
| `01` | Interactive Presentation Hub | Jump-to-section menu grid & Start CTA |
| `02` | Title Overview | Opening deck title & presenter card |
| `03` | Demystifying the Green Convergence | Core concepts & definitions |
| `04` | Why Consumers Prefer Eco-Friendly Products | Visual comparison & value drivers |
| `05` | Key Factors Influencing Green Purchases | Psychological purchase drivers |
| `06` | Interactive Green Consumer Decision Journey | 4-node clickable stage explorer |
| `07` | Market Growth & Brand ROI Metrics | Animated counters & SVG chart |
| `08` | Case Studies: Global Pioneers | Real-world green brand benchmarks |
| `09` | The Friction Points in Green Transition | Animated risk/friction progress meters |
| `10` | Recommendations for Winning Green Brands | Strategic action blueprint |
| `11` | Closing: The Future of Commerce is Green | Wrap-up & home navigation |

---

## Presenter Controls

| Input | Action |
| :--- | :--- |
| `ArrowRight` / `Space` / `PageDown` / Swipe Left | Next slide |
| `ArrowLeft` / `Backspace` / `PageUp` / Swipe Right | Previous slide |
| `H` | Return to Welcome Hub (`Slide 1`) |
| `S` | Toggle Speaker Notes drawer |
| `F` | Toggle Fullscreen mode |
| Header Theme Button | Switch between `dark-theme` and `light-theme` |

---

## Folder Structure

```text
presentation-app/
├── index.html          # 11-slide semantic deck markup, Google Fonts & Lucide Icons
├── app.js              # Defensive slide controller, journey state, counters & keyboard/touch hooks
├── style.css           # Glassmorphic dark/light themes, transitions & responsive layout
├── serve.js            # Zero-dependency Node.js static file server (port 8005)
├── assets/
│   ├── consumer_buying.jpg
│   ├── hero_eco_branding.jpg
│   └── sustainable_growth.jpg
├── run.bat             # Windows launcher (sets PORT=8005 and opens browser)
└── RUN_ON_ANY_PC.bat   # Portable Windows launcher
```

---

## Environment Variables

| Variable | Default | Purpose |
| :--- | :--- | :--- |
| `PORT` | `8005` | Port used by `serve.js` (`0.0.0.0`) |

---

## Running Locally

### Windows (One-Click)

```bat
run.bat
```

### Any OS (Node.js)

```bash
node serve.js
```

Open **`http://127.0.0.1:8005`** in your browser.
