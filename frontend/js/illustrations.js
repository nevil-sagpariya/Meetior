// ============================================================================
    // HAND-DRAWN SVG ILLUSTRATIONS FOR EVENT CARDS
    // ============================================================================
    const ILLUSTRATIONS = {
      riverfront: `
        <svg viewBox="0 0 320 180">
          <rect width="320" height="180" fill="#e8f6ff"/>
          <path d="M0 110 Q140 95 230 180 L0 180 Z" fill="#a3df70" stroke="#5b9e2d" stroke-width="2"/>
          <path d="M180 105 Q240 120 220 180 L320 180 L320 105 Z" fill="#6ec6ff" stroke="#2b82bf" stroke-width="2"/>
          <circle cx="65" cy="52" r="26" fill="#7ed957" stroke="#478c28" stroke-width="2"/>
          <rect x="61" y="75" width="8" height="32" fill="#8d5524"/>
          <circle cx="135" cy="48" r="28" fill="#7ed957" stroke="#478c28" stroke-width="2"/>
          <rect x="131" y="73" width="8" height="32" fill="#8d5524"/>
          <circle cx="105" cy="95" r="7" fill="#f1c27d" stroke="#333" stroke-width="1.5"/>
          <rect x="99" y="103" width="12" height="22" rx="3" fill="#ff6b81"/>
          <circle cx="128" cy="108" r="5.5" fill="#f1c27d" stroke="#333" stroke-width="1.5"/>
          <rect x="123" y="114" width="10" height="15" rx="2" fill="#ffd32a"/>
        </svg>`,
      kankaria: `
        <svg viewBox="0 0 320 180">
          <rect width="320" height="180" fill="#eef2ff"/>
          <rect y="138" width="320" height="42" fill="#9be36d"/>
          <circle cx="160" cy="75" r="48" fill="none" stroke="#8c7ae6" stroke-width="4"/>
          <circle cx="160" cy="75" r="32" fill="none" stroke="#00a8ff" stroke-width="2"/>
          <line x1="160" y1="75" x2="132" y2="145" stroke="#555" stroke-width="3.5"/>
          <line x1="160" y1="75" x2="188" y2="145" stroke="#555" stroke-width="3.5"/>
          <circle cx="160" cy="27" r="7" fill="#ff5e57"/>
          <circle cx="208" cy="75" r="7" fill="#ffd32a"/>
          <circle cx="160" cy="123" r="7" fill="#4bcffa"/>
          <circle cx="112" cy="75" r="7" fill="#2ecc71"/>
          <polygon points="45,140 70,105 95,140" fill="#ffdd59" stroke="#e17055" stroke-width="2"/>
        </svg>`,
      folkMusic: `
        <svg viewBox="0 0 320 180">
          <rect width="320" height="180" fill="#fff6d6"/>
          <ellipse cx="160" cy="152" rx="135" ry="20" fill="#f7d794" stroke="#d19036" stroke-width="2"/>
          <circle cx="90" cy="72" r="14" fill="#e0ac69" stroke="#333" stroke-width="1.8"/>
          <path d="M74 135 Q90 88 106 135 Z" fill="#78e08f" stroke="#333" stroke-width="1.8"/>
          <circle cx="160" cy="64" r="15" fill="#e0ac69" stroke="#333" stroke-width="1.8"/>
          <path d="M145 56 Q160 40 175 56 Z" fill="#eb4d4b" stroke="#333" stroke-width="1.8"/>
          <path d="M140 135 Q160 84 180 135 Z" fill="#f0932b" stroke="#333" stroke-width="1.8"/>
          <circle cx="230" cy="72" r="14" fill="#e0ac69" stroke="#333" stroke-width="1.8"/>
          <path d="M214 135 Q230 88 246 135 Z" fill="#686de0" stroke="#333" stroke-width="1.8"/>
          <text x="55" y="45" font-size="22" fill="#333">♪</text>
          <text x="195" y="38" font-size="22" fill="#333">♫</text>
          <text x="255" y="52" font-size="20" fill="#333">♪</text>
        </svg>`,
      stepwell: `
        <svg viewBox="0 0 500 310">
          <rect width="500" height="310" fill="#dfeffc"/>
          <polygon points="0,0 135,70 135,245 0,310" fill="#cfa676" stroke="#5c4228" stroke-width="2"/>
          <polygon points="500,0 365,70 365,245 500,310" fill="#c49866" stroke="#5c4228" stroke-width="2"/>
          <rect x="135" y="70" width="230" height="175" fill="#dcb587" stroke="#5c4228" stroke-width="2"/>
          <line x1="135" y1="115" x2="365" y2="115" stroke="#5c4228" stroke-width="3"/>
          <line x1="135" y1="165" x2="365" y2="165" stroke="#5c4228" stroke-width="3"/>
          <rect x="95" y="190" width="24" height="95" fill="#b88b5a" stroke="#4a331d" stroke-width="2.2"/>
          <rect x="165" y="190" width="22" height="95" fill="#b88b5a" stroke="#4a331d" stroke-width="2.2"/>
          <rect x="239" y="190" width="22" height="95" fill="#b88b5a" stroke="#4a331d" stroke-width="2.2"/>
          <rect x="313" y="190" width="22" height="95" fill="#b88b5a" stroke="#4a331d" stroke-width="2.2"/>
          <rect x="381" y="190" width="24" height="95" fill="#b88b5a" stroke="#4a331d" stroke-width="2.2"/>
          <rect x="65" y="178" width="370" height="14" fill="#a87c4f" stroke="#4a331d" stroke-width="2.2"/>
          <polygon points="0,310 95,285 405,285 500,310" fill="#b3885b" stroke="#4a331d" stroke-width="2"/>
        </svg>`,
      ashramArt: `
        <svg viewBox="0 0 320 180">
          <rect width="320" height="180" fill="#fff3d1"/>
          <rect y="125" width="320" height="55" fill="#d9b382"/>
          <polygon points="60,95 165,65 270,95" fill="#a64b2a" stroke="#5c2612" stroke-width="2"/>
          <rect x="75" y="95" width="180" height="38" fill="#f5ebe1" stroke="#5c4228" stroke-width="2"/>
          <circle cx="60" cy="48" r="38" fill="#588157" stroke="#344e41" stroke-width="2"/>
          <circle cx="265" cy="52" r="34" fill="#588157" stroke="#344e41" stroke-width="2"/>
        </svg>`,
      patangDinner: `
        <svg viewBox="0 0 320 180">
          <rect width="320" height="180" fill="#dff3ff"/>
          <path d="M0 145 L320 145 L320 180 L0 180 Z" fill="#70a1ff"/>
          <rect x="85" y="62" width="22" height="85" fill="#ced6e0" stroke="#57606f" stroke-width="2"/>
          <ellipse cx="96" cy="52" rx="38" ry="14" fill="#a4b0be" stroke="#2f3542" stroke-width="2"/>
          <ellipse cx="96" cy="46" rx="28" ry="8" fill="#70a1ff" stroke="#2f3542" stroke-width="1.5"/>
          <polygon points="155,145 215,92 265,145" fill="#dfe4ea" stroke="#57606f" stroke-width="2"/>
        </svg>`
    };

    function getEventIllustration(ev) {
      if (ev && ev.art && typeof ev.art === 'string' && ev.art.trim().startsWith('<svg')) {
        return ev.art;
      }
      const cat = ((ev && ev.category && (ev.category.name || ev.category.slug || ev.category)) || '').toLowerCase();
      if (cat.includes('music') || cat.includes('nightlife') || cat.includes('jam') || cat.includes('folk')) {
        return ILLUSTRATIONS.folkMusic;
      }
      if (cat.includes('food') || cat.includes('festival') || cat.includes('dinner') || cat.includes('dining')) {
        return ILLUSTRATIONS.patangDinner;
      }
      if (cat.includes('art') || cat.includes('workshop') || cat.includes('sketch') || cat.includes('painting') || cat.includes('craft') || cat.includes('lit')) {
        return ILLUSTRATIONS.ashramArt;
      }
      if (cat.includes('carnival') || cat.includes('fun') || cat.includes('fair')) {
        return ILLUSTRATIONS.kankaria;
      }
      if (cat.includes('heritage') || cat.includes('history') || cat.includes('culture') || cat.includes('monument')) {
        return ILLUSTRATIONS.stepwell;
      }
      return ILLUSTRATIONS.riverfront;
    }

    function getEventFallbackImageUrl(ev) {
      const cat = ((ev && ev.category && (ev.category.name || ev.category.slug || ev.category)) || '').toLowerCase();
      if (cat.includes('food') || cat.includes('festival') || cat.includes('dining')) return '/uploads/events/streetfood.jpg';
      if (cat.includes('music') || cat.includes('nightlife') || cat.includes('jam')) return '/uploads/events/musicjam.jpg';
      if (cat.includes('art') || cat.includes('workshop') || cat.includes('craft')) return '/uploads/events/potterycraft.jpg';
      if (cat.includes('heritage') || cat.includes('history')) return '/uploads/events/heritagewalk.jpg';
      if (cat.includes('sport') || cat.includes('outdoor') || cat.includes('yoga') || cat.includes('cycling')) return '/uploads/events/morningyoga.jpg';
      if (cat.includes('carnival') || cat.includes('fun') || cat.includes('puppet')) return '/uploads/events/kankariacarnival.jpg';
      if (cat.includes('tech') || cat.includes('dev') || cat.includes('code')) return '/uploads/events/techmeetup.jpg';
      return '/uploads/events/streetfood.jpg';
    }
