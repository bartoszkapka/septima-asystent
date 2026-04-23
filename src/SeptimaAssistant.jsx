import { useState, useEffect, createContext, useContext, Fragment } from "react";
import {
  Moon,
  ChevronRight,
  ChevronLeft,
  Check,
  Circle,
  RotateCcw,
  BookOpen,
  Sparkles,
  Users,
  Home,
  Leaf,
  Snowflake,
  Flower2,
  Sun,
  Eye,
  Skull,
  FlaskConical,
  Heart,
  Music,
  UserPlus,
  Scale,
  Hourglass,
  Footprints,
  Droplets,
  Crown,
  Target,
  Gavel,
  Trophy,
  AlertTriangle,
  ListChecks,
  X,
} from "lucide-react";

// ============ PHYSICAL ELEMENT ICONS ============
// Stylizowane reprezentacje fizycznych komponentów gry — kształty i kolory
// zgodne z tym, co leży na stole, żeby pomóc rozpoznać o czym mowa.

const IngredientToken = ({ type, size = 32 }) => {
  const cfg = {
    jagoda:  { fill: "#2d3d7a", stroke: "#0d1638" },
    czaszka: { fill: "#e0d2ae", stroke: "#4a3820" },
    ziola:   { fill: "#3d7044", stroke: "#1a3020" },
    grzyb:   { fill: "#8a3a50", stroke: "#4a1828" },
    korzen:  { fill: "#7a3a18", stroke: "#3a1808" },
  }[type];
  return (
    <svg width={size} height={size} viewBox="0 0 40 40">
      {/* Pentagon bazowy */}
      <polygon
        points="20,2.5 37.5,14.5 31,35.5 9,35.5 2.5,14.5"
        fill={cfg.fill}
        stroke={cfg.stroke}
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      {/* Wewnętrzny konturek dla głębi */}
      <polygon
        points="20,5 35,15.5 29,33.5 11,33.5 5,15.5"
        fill="none"
        stroke={cfg.stroke}
        strokeWidth="0.4"
        opacity="0.5"
      />

      {type === "jagoda" && (
        <g>
          {/* Ogonek i listek */}
          <path d="M20,10 Q19,8 17,7 Q15,8 16,10" fill="#4a6a2a" stroke="#253010" strokeWidth="0.6" />
          <path d="M20,10 Q21,8 23,7 Q25,8 24,10" fill="#4a6a2a" stroke="#253010" strokeWidth="0.6" />
          <line x1="20" y1="10" x2="20" y2="14" stroke="#3a2810" strokeWidth="0.8" />
          {/* Kiść 4 jagód */}
          <circle cx="15" cy="20" r="4" fill="#4a68a8" stroke="#1a2454" strokeWidth="1" />
          <circle cx="24" cy="18" r="3.8" fill="#4a68a8" stroke="#1a2454" strokeWidth="1" />
          <circle cx="20" cy="25" r="4.2" fill="#4a68a8" stroke="#1a2454" strokeWidth="1" />
          <circle cx="26" cy="26" r="3.5" fill="#4a68a8" stroke="#1a2454" strokeWidth="1" />
          <circle cx="14" cy="28" r="3" fill="#4a68a8" stroke="#1a2454" strokeWidth="1" />
          {/* Połysk na każdej jagodzie */}
          <circle cx="13.5" cy="18.5" r="1" fill="#a8c0e8" opacity="0.7" />
          <circle cx="22.5" cy="16.5" r="0.8" fill="#a8c0e8" opacity="0.7" />
          <circle cx="18.5" cy="23" r="1" fill="#a8c0e8" opacity="0.7" />
          <circle cx="24.5" cy="24.5" r="0.6" fill="#a8c0e8" opacity="0.6" />
          {/* Charakterystyczne oczka jagód */}
          <circle cx="15" cy="20" r="0.8" fill="#0a1030" />
          <circle cx="24" cy="18" r="0.7" fill="#0a1030" />
          <circle cx="20" cy="25" r="0.8" fill="#0a1030" />
        </g>
      )}

      {type === "czaszka" && (
        <g>
          {/* Górna część czaszki */}
          <path
            d="M12,18 Q12,10 20,10 Q28,10 28,18 L28,22 Q28,24 26,25 L26,27 L24,27 L24,30 L22,30 L22,27 L18,27 L18,30 L16,30 L16,27 L14,27 L14,25 Q12,24 12,22 Z"
            fill="#f5ecd3"
            stroke="#3a2410"
            strokeWidth="1.2"
          />
          {/* Oczodoły */}
          <ellipse cx="16" cy="18" rx="2.2" ry="2.5" fill="#2a1810" />
          <ellipse cx="24" cy="18" rx="2.2" ry="2.5" fill="#2a1810" />
          <circle cx="16.5" cy="17.5" r="0.5" fill="#8a7050" opacity="0.6" />
          <circle cx="24.5" cy="17.5" r="0.5" fill="#8a7050" opacity="0.6" />
          {/* Nos trójkątny */}
          <path d="M19.3,22 L20.7,22 L20,24 Z" fill="#2a1810" />
          {/* Zęby — linie */}
          <path
            d="M15,25.5 L15,27 M17,25.5 L17,27 M19,25.5 L19,27 M21,25.5 L21,27 M23,25.5 L23,27 M25,25.5 L25,27"
            stroke="#3a2410"
            strokeWidth="0.7"
          />
          {/* Szczęka linia */}
          <path d="M14,25.5 L26,25.5" stroke="#3a2410" strokeWidth="0.5" />
          {/* Pęknięcie na czole */}
          <path d="M17,12 Q18,14 17,16" stroke="#5a4020" strokeWidth="0.4" fill="none" />
        </g>
      )}

      {type === "ziola" && (
        <g>
          {/* Łodyga */}
          <path d="M20,32 Q20,24 20,12" stroke="#1a3018" strokeWidth="1.5" fill="none" strokeLinecap="round" />
          {/* Listki parami */}
          <path d="M20,15 Q15,13 13,15 Q14,17 20,17 Z" fill="#a5d098" stroke="#1a3018" strokeWidth="0.8" />
          <path d="M20,15 Q25,13 27,15 Q26,17 20,17 Z" fill="#a5d098" stroke="#1a3018" strokeWidth="0.8" />
          <path d="M20,20 Q14,18 12,21 Q14,23 20,22 Z" fill="#a5d098" stroke="#1a3018" strokeWidth="0.8" />
          <path d="M20,20 Q26,18 28,21 Q26,23 20,22 Z" fill="#a5d098" stroke="#1a3018" strokeWidth="0.8" />
          <path d="M20,25 Q15,24 14,27 Q16,28 20,27 Z" fill="#a5d098" stroke="#1a3018" strokeWidth="0.8" />
          <path d="M20,25 Q25,24 26,27 Q24,28 20,27 Z" fill="#a5d098" stroke="#1a3018" strokeWidth="0.8" />
          {/* Żyłki na listkach */}
          <path d="M14,15.5 Q17,15.8 20,16" stroke="#1a3018" strokeWidth="0.3" fill="none" />
          <path d="M26,15.5 Q23,15.8 20,16" stroke="#1a3018" strokeWidth="0.3" fill="none" />
          {/* Kwiatek na górze */}
          <circle cx="20" cy="11" r="1.8" fill="#e8d468" stroke="#6a5020" strokeWidth="0.5" />
          <circle cx="20" cy="11" r="0.7" fill="#8a6820" />
        </g>
      )}

      {type === "grzyb" && (
        <g>
          {/* Kapelusz */}
          <path
            d="M9,22 Q9,12 20,11 Q31,12 31,22 Q31,23.5 29,23.5 L11,23.5 Q9,23.5 9,22 Z"
            fill="#c85a72"
            stroke="#4a1828"
            strokeWidth="1.2"
          />
          {/* Białe kropki (muchomor-styl) */}
          <circle cx="14" cy="17" r="1.8" fill="#f5ecd3" stroke="#7a5a30" strokeWidth="0.3" />
          <circle cx="20" cy="13.5" r="1.4" fill="#f5ecd3" stroke="#7a5a30" strokeWidth="0.3" />
          <circle cx="26" cy="17" r="1.6" fill="#f5ecd3" stroke="#7a5a30" strokeWidth="0.3" />
          <circle cx="17" cy="20" r="1.2" fill="#f5ecd3" stroke="#7a5a30" strokeWidth="0.3" />
          <circle cx="23" cy="20.5" r="1.3" fill="#f5ecd3" stroke="#7a5a30" strokeWidth="0.3" />
          {/* Dolna krawędź kapelusza */}
          <path d="M11,23.5 L29,23.5" stroke="#4a1828" strokeWidth="1" />
          {/* Blaszki pod kapeluszem */}
          <path
            d="M13,23.5 L13,24.5 M16,23.5 L16,24.5 M20,23.5 L20,24.5 M24,23.5 L24,24.5 M27,23.5 L27,24.5"
            stroke="#5a2838"
            strokeWidth="0.5"
          />
          {/* Trzon */}
          <path
            d="M16,24.5 L16,30 Q16,32 18,32 L22,32 Q24,32 24,30 L24,24.5 Z"
            fill="#f0e4c8"
            stroke="#5a4a30"
            strokeWidth="1"
          />
          {/* Pierścień na trzonie */}
          <ellipse cx="20" cy="27" rx="4.5" ry="1" fill="#e0d0a8" stroke="#5a4a30" strokeWidth="0.6" />
          {/* Cień na trzonie */}
          <path d="M23,25 Q24,28 23,32" stroke="#8a7050" strokeWidth="0.8" fill="none" opacity="0.6" />
        </g>
      )}

      {type === "korzen" && (
        <g>
          {/* Listki u góry */}
          <path d="M17,11 Q15,8 14,6" stroke="#3d6a2a" strokeWidth="1.2" fill="none" strokeLinecap="round" />
          <path d="M20,11 Q20,7 20,5" stroke="#3d6a2a" strokeWidth="1.4" fill="none" strokeLinecap="round" />
          <path d="M23,11 Q25,8 26,6" stroke="#3d6a2a" strokeWidth="1.2" fill="none" strokeLinecap="round" />
          <path d="M15,7 Q13,7 12,8 Q13,9 14,8 Z" fill="#5a8a3a" stroke="#253010" strokeWidth="0.4" />
          <path d="M25,7 Q27,7 28,8 Q27,9 26,8 Z" fill="#5a8a3a" stroke="#253010" strokeWidth="0.4" />
          <path d="M19,5 Q18,4 17,4 Q18,6 19,6 Z" fill="#5a8a3a" stroke="#253010" strokeWidth="0.4" />
          <path d="M21,5 Q22,4 23,4 Q22,6 21,6 Z" fill="#5a8a3a" stroke="#253010" strokeWidth="0.4" />
          {/* Główny korzeń — zwężający się */}
          <path
            d="M17,11 L23,11 L25,17 Q25,22 23,27 L20,32 L17,27 Q15,22 15,17 Z"
            fill="#d08a48"
            stroke="#4a2010"
            strokeWidth="1.2"
          />
          {/* Drobne korzonki */}
          <path d="M16,18 Q12,20 11,24" stroke="#4a2010" strokeWidth="1.2" fill="none" strokeLinecap="round" />
          <path d="M24,18 Q28,20 29,24" stroke="#4a2010" strokeWidth="1.2" fill="none" strokeLinecap="round" />
          <path d="M15,23 Q11,25 10,28" stroke="#4a2010" strokeWidth="1" fill="none" strokeLinecap="round" />
          <path d="M25,23 Q29,25 30,28" stroke="#4a2010" strokeWidth="1" fill="none" strokeLinecap="round" />
          <path d="M18,30 Q17,32 16,33" stroke="#4a2010" strokeWidth="0.8" fill="none" strokeLinecap="round" />
          <path d="M22,30 Q23,32 24,33" stroke="#4a2010" strokeWidth="0.8" fill="none" strokeLinecap="round" />
          {/* Poziome prążki na korzeniu */}
          <path d="M17,15 L23,15" stroke="#7a3810" strokeWidth="0.4" fill="none" />
          <path d="M16,19 L24,19" stroke="#7a3810" strokeWidth="0.4" fill="none" />
          <path d="M17,24 L23,24" stroke="#7a3810" strokeWidth="0.4" fill="none" />
          <path d="M18,28 L22,28" stroke="#7a3810" strokeWidth="0.4" fill="none" />
        </g>
      )}
    </svg>
  );
};

const ElixirBottle = ({ type, size = 32 }) => {
  const cfg = {
    slepota:      { liquid: "#6aa8dc", stroke: "#1a4870", symbol: "eye", healing: true },
    paraliz:      { liquid: "#d4ac40", stroke: "#6a5010", symbol: "hand", healing: true },
    infekcja:     { liquid: "#c85a6a", stroke: "#6a1828", symbol: "bones", healing: true },
    uspokajajacy: { liquid: "#a080d4", stroke: "#4a2870", symbol: "calm" },
    latania:      { liquid: "#e08a20", stroke: "#6a3a08", symbol: "wing" },
    milosny:      { liquid: "#d04060", stroke: "#6a1020", symbol: "heart" },
    olej:         { liquid: "#3a3050", stroke: "#10081a", symbol: "spiral" },
  }[type];
  return (
    <svg width={size} height={size} viewBox="0 0 40 40">
      {/* Korek okrągły */}
      <ellipse cx="20" cy="4" rx="3.5" ry="1.2" fill="#8a5828" stroke="#3a2010" strokeWidth="0.6" />
      <rect x="16.5" y="3.5" width="7" height="4" fill="#6a4018" stroke="#3a2010" strokeWidth="0.7" />
      <ellipse cx="20" cy="7.5" rx="3.5" ry="1" fill="#4a2810" stroke="#2a1408" strokeWidth="0.5" />
      {/* Wąska szyjka */}
      <path d="M17.5,8 L17.5,13 L15,16 L15,17 L25,17 L25,16 L22.5,13 L22.5,8 Z"
        fill="#e8ddc0" stroke="#4a3820" strokeWidth="1" opacity="0.35" />
      {/* Korpus butelki — pękaty */}
      <path
        d="M14,17 L26,17 Q28,18 28,22 L28,30 Q28,36 20,36 Q12,36 12,30 L12,22 Q12,18 14,17 Z"
        fill="#e8ddc0"
        stroke="#4a3820"
        strokeWidth="1.2"
        opacity="0.35"
      />
      {/* Płyn wewnątrz */}
      <path
        d="M14.5,20 L25.5,20 Q27,20.5 27,22 L27,30 Q27,35 20,35 Q13,35 13,30 L13,22 Q13,20.5 14.5,20 Z"
        fill={cfg.liquid}
        stroke={cfg.stroke}
        strokeWidth="0.8"
      />
      {/* Bąbelki */}
      <circle cx="23" cy="24" r="1.2" fill="#fff" opacity="0.4" />
      <circle cx="16" cy="31" r="0.8" fill="#fff" opacity="0.3" />
      <circle cx="22" cy="33" r="0.5" fill="#fff" opacity="0.3" />
      {/* Etykieta owinięta wokół */}
      <path
        d="M13.5,24 L26.5,24 Q27,24 27,24.5 L27,30 Q27,30.5 26.5,30.5 L13.5,30.5 Q13,30.5 13,30 L13,24.5 Q13,24 13.5,24 Z"
        fill="#f5ecd3"
        stroke={cfg.stroke}
        strokeWidth="0.7"
      />
      {/* Symbol na etykiecie */}
      {cfg.symbol === "eye" && (
        <g fill="none" stroke={cfg.stroke} strokeWidth="1.2" strokeLinecap="round">
          <path d="M15.5,27.3 Q20,25 24.5,27.3" />
          <path d="M15.5,27.3 Q20,29.5 24.5,27.3" />
          <circle cx="20" cy="27.3" r="1.3" fill={cfg.stroke} stroke="none" />
        </g>
      )}
      {cfg.symbol === "hand" && (
        <g fill={cfg.stroke} stroke={cfg.stroke} strokeWidth="0.5">
          <path d="M17,30 L17,27 Q17,26 18,26 L18,28 L18.5,28 L18.5,25.5 Q18.5,24.8 19.2,24.8 L19.2,28 L19.7,28 L19.7,25 Q19.7,24.3 20.4,24.3 L20.4,28 L20.9,28 L20.9,25.3 Q20.9,24.6 21.6,24.6 L21.6,28 Q21.6,30 19.3,30 Z" />
        </g>
      )}
      {cfg.symbol === "bones" && (
        <g fill={cfg.stroke} strokeWidth="0.5">
          <circle cx="17" cy="26" r="0.8" />
          <circle cx="17" cy="28.5" r="0.8" />
          <rect x="16.5" y="26" width="1" height="2.5" />
          <circle cx="23" cy="26" r="0.8" />
          <circle cx="23" cy="28.5" r="0.8" />
          <rect x="22.5" y="26" width="1" height="2.5" />
          <path d="M17,27.3 L23,27.3" stroke={cfg.stroke} strokeWidth="1" transform="rotate(15 20 27.3)" />
          <path d="M17,27.3 L23,27.3" stroke={cfg.stroke} strokeWidth="1" transform="rotate(-15 20 27.3)" />
        </g>
      )}
      {cfg.symbol === "calm" && (
        <g fill="none" stroke={cfg.stroke} strokeWidth="1" strokeLinecap="round">
          <path d="M16,26 Q18,25 20,26 Q22,27 24,26" />
          <path d="M16,28 Q18,27 20,28 Q22,29 24,28" />
        </g>
      )}
      {cfg.symbol === "wing" && (
        <g fill={cfg.stroke} stroke={cfg.stroke} strokeWidth="0.5">
          <path d="M15,28 Q17,24 20,25 Q22,27 20,29 Q17,29 15,28 Z" />
          <path d="M20,25 Q23,24 25,28 Q23,29 20,29" />
          <path d="M17,27 L22,27" stroke="#f5ecd3" strokeWidth="0.3" />
        </g>
      )}
      {cfg.symbol === "heart" && (
        <path
          d="M20,29.5 Q16,27 16,25.5 Q16,24 17.5,24 Q19,24 20,25.5 Q21,24 22.5,24 Q24,24 24,25.5 Q24,27 20,29.5 Z"
          fill={cfg.stroke}
        />
      )}
      {cfg.symbol === "spiral" && (
        <g fill="none" stroke={cfg.stroke} strokeWidth="1" strokeLinecap="round">
          <path d="M20,27 Q22,25 20,24 Q17,24 17,27 Q17,29.5 20,29.5 Q23,29.5 23,26.5" />
        </g>
      )}
      {/* Odblask na szkle */}
      <rect x="14.5" y="18" width="1.8" height="14" rx="0.8" fill="#fff" opacity="0.35" />
      <rect x="15" y="22" width="0.6" height="6" rx="0.3" fill="#fff" opacity="0.5" />
    </svg>
  );
};

const SickToken = ({ type, flag = "yellow", size = 32 }) => {
  const flagColor = flag === "yellow" ? "#d4a840" : "#3a6cb8";
  const bg = { niewidomy: "#d8c4b4", sparalizowany: "#b8d4c8", zainfekowany: "#bac0d4" }[type];
  return (
    <svg width={size} height={size} viewBox="0 0 40 40">
      {/* Drążek flagi */}
      <rect x="10" y="1.5" width="1.5" height="8" fill="#2a1810" />
      {/* Flaga trójkątna */}
      <path
        d={`M11.5,1.5 L17,1.5 L15,4 L17,6.5 L11.5,6.5 Z`}
        fill={flagColor}
        stroke="#1a0c05"
        strokeWidth="0.6"
      />
      {/* Gwiazdka na fladze */}
      <circle cx="13.5" cy="4" r="0.7" fill="#fff" opacity="0.6" />
      {/* Pentagon */}
      <polygon
        points="20,6.5 37,18 31,36 9,36 3,18"
        fill={bg}
        stroke="#3a2418"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      {/* Wewnętrzny konturek */}
      <polygon
        points="20,9 35,18.5 29,34 11,34 5,18.5"
        fill="none"
        stroke="#3a2418"
        strokeWidth="0.4"
        opacity="0.4"
      />

      {type === "niewidomy" && (
        <g>
          {/* Głowa/profil */}
          <path
            d="M14,16 Q14,12 20,12 Q26,12 26,16 L26,24 Q26,28 22,28 L18,28 Q14,28 14,24 Z"
            fill="#e8cab8"
            stroke="#4a2810"
            strokeWidth="1"
          />
          {/* Włosy/chusta */}
          <path
            d="M12,16 Q14,10 20,10 Q26,10 28,16 L26,18 Q22,15 18,15 Q15,16 14,18 Z"
            fill="#4a2818"
            stroke="#2a1408"
            strokeWidth="0.6"
          />
          {/* Zamknięte oko z rzęsami */}
          <path
            d="M16,20 Q19,22 22,20"
            stroke="#2a1408"
            strokeWidth="1.3"
            fill="none"
            strokeLinecap="round"
          />
          <path d="M17,20.5 L16.5,22" stroke="#2a1408" strokeWidth="0.5" strokeLinecap="round" />
          <path d="M19,21.3 L19,22.5" stroke="#2a1408" strokeWidth="0.5" strokeLinecap="round" />
          <path d="M21,20.5 L21.5,22" stroke="#2a1408" strokeWidth="0.5" strokeLinecap="round" />
          {/* X — symbol ślepoty */}
          <path
            d="M14,14 L18,18 M18,14 L14,18"
            stroke="#8a2020"
            strokeWidth="1"
            strokeLinecap="round"
          />
          {/* Usta */}
          <path d="M18,25 Q20,25.5 22,25" stroke="#4a2818" strokeWidth="0.6" fill="none" strokeLinecap="round" />
        </g>
      )}

      {type === "sparalizowany" && (
        <g>
          {/* Otwarta dłoń */}
          <path
            d="M14,29 L14,19 Q14,18 15,18 L15.5,15 Q15.5,14 16.5,14 L17,18 L17.5,18 L17.5,13 Q17.5,12 18.5,12 L19,18 L19.5,18 L19.5,12.5 Q19.5,11.5 20.5,11.5 L21,18 L21.5,18 L21.5,13 Q21.5,12 22.5,12 L23,18 L24,18 Q24,17 25,17 Q26,17.3 26,19 L26,26 Q26,30 22,31 L18,31 Q14,31 14,28 Z"
            fill="#f0d8b8"
            stroke="#4a2810"
            strokeWidth="1.1"
            strokeLinejoin="round"
          />
          {/* Linie na dłoni */}
          <path d="M18,22 Q20,23 22,22" stroke="#8a5828" strokeWidth="0.5" fill="none" />
          <path d="M18,25 Q20,26 22,25" stroke="#8a5828" strokeWidth="0.5" fill="none" />
          <path d="M17,20 L17,26" stroke="#8a5828" strokeWidth="0.3" fill="none" />
          <path d="M23,20 L23,26" stroke="#8a5828" strokeWidth="0.3" fill="none" />
          {/* Nadgarstek */}
          <path d="M15,29 L25,29 M15,30.5 L25,30.5" stroke="#4a2810" strokeWidth="0.4" />
        </g>
      )}

      {type === "zainfekowany" && (
        <g>
          {/* Klatka piersiowa z żebrami */}
          <path
            d="M14,13 Q14,11 16,11 L24,11 Q26,11 26,13 L26,30 Q26,32 24,32 L16,32 Q14,32 14,30 Z"
            fill="#e8e0c8"
            stroke="#3a2818"
            strokeWidth="1.2"
          />
          {/* Kręgosłup środkowy */}
          <rect x="19.3" y="11" width="1.4" height="21" fill="#a8906c" stroke="#3a2818" strokeWidth="0.4" />
          {/* Żebra */}
          <path d="M15,15 Q20,14 25,15" stroke="#3a2818" strokeWidth="1.1" fill="none" strokeLinecap="round" />
          <path d="M15,18 Q20,17 25,18" stroke="#3a2818" strokeWidth="1.1" fill="none" strokeLinecap="round" />
          <path d="M15,21 Q20,20 25,21" stroke="#3a2818" strokeWidth="1.1" fill="none" strokeLinecap="round" />
          <path d="M15,24 Q20,23 25,24" stroke="#3a2818" strokeWidth="1.1" fill="none" strokeLinecap="round" />
          <path d="M16,27 Q20,26 24,27" stroke="#3a2818" strokeWidth="1" fill="none" strokeLinecap="round" />
          <path d="M17,29.5 Q20,29 23,29.5" stroke="#3a2818" strokeWidth="0.8" fill="none" strokeLinecap="round" />
          {/* Czachopodobna głowa na górze */}
          <ellipse cx="20" cy="11" rx="3" ry="1.5" fill="#d8c09a" stroke="#3a2818" strokeWidth="0.6" />
        </g>
      )}
    </svg>
  );
};

const CrystalToken = ({ size = 32 }) => (
  <svg width={size} height={size} viewBox="0 0 40 40">
    {/* Poświata */}
    <circle cx="20" cy="20" r="17" fill="#d14a8e" opacity="0.08" />
    {/* Główny kryształ — wydłużony sześciokąt */}
    <polygon
      points="20,3 31,13 28,34 12,34 9,13"
      fill="#c83878"
      stroke="#5a1240"
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
    {/* Fasety — prawa strona jaśniejsza */}
    <polygon points="20,3 31,13 28,34 20,34" fill="#e060a0" opacity="0.75" />
    {/* Lewa strona ciemniejsza */}
    <polygon points="20,3 9,13 12,34 20,34" fill="#a02860" opacity="0.65" />
    {/* Górna faseta — pasek */}
    <polygon points="20,3 31,13 9,13" fill="#ed7ab0" opacity="0.5" />
    {/* Kontury fasetek */}
    <line x1="20" y1="3" x2="20" y2="34" stroke="#5a1240" strokeWidth="0.8" />
    <line x1="9" y1="13" x2="31" y2="13" stroke="#5a1240" strokeWidth="0.8" />
    <line x1="12" y1="34" x2="14" y2="13" stroke="#5a1240" strokeWidth="0.5" opacity="0.7" />
    <line x1="28" y1="34" x2="26" y2="13" stroke="#5a1240" strokeWidth="0.5" opacity="0.7" />
    {/* Wewnętrzny błysk */}
    <polygon points="20,6 22,11 19,11" fill="#fff" opacity="0.55" />
    <polygon points="23,15 25,19 22,19" fill="#fff" opacity="0.3" />
  </svg>
);

const KnowledgeStar = ({ value = 1, size = 32 }) => {
  const cfg = {
    1: { fill: "#8a4020", stroke: "#3a1808", text: "#f5ecd3" },   // brąz
    5: { fill: "#9ca0a8", stroke: "#3a3a3a", text: "#1a1a1a" },   // srebro
    10: { fill: "#d4ae58", stroke: "#6a5020", text: "#3a2810" },  // złoto
  }[value];
  return (
    <svg width={size} height={size} viewBox="0 0 40 40">
      {/* 7-promienna gwiazda */}
      <path
        d="M20,2 L22.5,13 L34,11 L26,20 L34,29 L22.5,27 L20,38 L17.5,27 L6,29 L14,20 L6,11 L17.5,13 Z"
        fill={cfg.fill}
        stroke={cfg.stroke}
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      {/* Wewnętrzny okrąg */}
      <circle cx="20" cy="20" r="7" fill="none" stroke={cfg.stroke} strokeWidth="0.8" opacity="0.6" />
      {/* Wartość */}
      <text
        x="20"
        y="24.5"
        textAnchor="middle"
        fontSize="10"
        fontWeight="bold"
        fill={cfg.text}
        fontFamily="Cinzel, Georgia, serif"
      >
        {value}
      </text>
    </svg>
  );
};

const MeepleFigure = ({ variant = "loyal", playerColor = "#4d7a5c", size = 32 }) => {
  const color = variant === "rabid" ? "#b82a1a" : playerColor;
  const stroke = variant === "rabid" ? "#4a0a04" : "#1a2a1a";
  return (
    <svg width={size} height={size} viewBox="0 0 40 40">
      {/* Klasyczny kształt meepla: głowa, wyciągnięte ramiona, tułów, nogi */}
      <path
        d="M20,4 Q23.5,4 23.5,8 Q23.5,11 21,12 Q24,13 27,14 Q30,15 33,17 Q35,18 34,20 Q33,21 31,20.5 L29,20 L29,33 Q29,35 27,35 L24,35 L22.5,27 L17.5,27 L16,35 L13,35 Q11,35 11,33 L11,20 L9,20.5 Q7,21 6,20 Q5,18 7,17 Q10,15 13,14 Q16,13 19,12 Q16.5,11 16.5,8 Q16.5,4 20,4 Z"
        fill={color}
        stroke={stroke}
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      {/* Lekki cień */}
      <path
        d="M20,4 Q16.5,4 16.5,8 Q16.5,11 19,12"
        fill="none"
        stroke="#fff"
        strokeWidth="0.6"
        opacity="0.15"
      />
    </svg>
  );
};

const HunterFigure = ({ size = 32 }) => (
  <svg width={size} height={size} viewBox="0 0 40 40">
    {/* Duży kapelusz */}
    <ellipse cx="20" cy="11" rx="11" ry="2" fill="#1a0408" stroke="#0a0204" strokeWidth="0.8" />
    <path d="M14,5 L26,5 Q27,5 27,6 L27,10 L13,10 L13,6 Q13,5 14,5 Z" fill="#3a0a12" stroke="#0a0204" strokeWidth="0.8" />
    {/* Wstążka na kapeluszu */}
    <rect x="13" y="9" width="14" height="1.5" fill="#1a0408" />
    {/* Głowa z brodą */}
    <path
      d="M16,12 L24,12 L24,17 Q24,20 22,21 L22,23 L18,23 L18,21 Q16,20 16,17 Z"
      fill="#d8b498"
      stroke="#2a1408"
      strokeWidth="0.8"
    />
    {/* Cień twarzy (półmrok pod kapeluszem) */}
    <rect x="16" y="12" width="8" height="3" fill="#3a1810" opacity="0.6" />
    {/* Oczy świecące */}
    <circle cx="18.3" cy="14" r="0.6" fill="#ffcc40" />
    <circle cx="21.7" cy="14" r="0.6" fill="#ffcc40" />
    {/* Płaszcz z wysokim kołnierzem */}
    <path
      d="M13,22 Q12,21 12,19 L14,18 L17,22 L23,22 L26,18 L28,19 Q28,21 27,22 L30,34 L27,36 L24,30 L16,30 L13,36 L10,34 Z"
      fill="#7a2028"
      stroke="#3a0812"
      strokeWidth="1.2"
      strokeLinejoin="round"
    />
    {/* Kołnierzyk */}
    <path d="M17,22 L18,25 L22,25 L23,22" fill="#2a0810" stroke="#1a0408" strokeWidth="0.6" />
    {/* Guziki */}
    <circle cx="20" cy="27" r="0.5" fill="#d4a040" />
    <circle cx="20" cy="30" r="0.5" fill="#d4a040" />
  </svg>
);

const LeaderFigure = ({ color = "#4d7a5c", size = 32 }) => (
  <svg width={size} height={size} viewBox="0 0 40 40">
    {/* Kaptur */}
    <path
      d="M20,3 Q11,4 9,13 L8,18 Q8,22 10,24 L11,28 L13,29 L13,36 L16,36 L16.5,30 L23.5,30 L24,36 L27,36 L27,29 L29,28 L30,24 Q32,22 32,18 L31,13 Q29,4 20,3 Z"
      fill={color}
      stroke="#1a2018"
      strokeWidth="1.2"
      strokeLinejoin="round"
    />
    {/* Cień kaptura */}
    <path
      d="M13,12 Q13,9 20,8 Q27,9 27,12 L27,15 Q27,18 25,19 L15,19 Q13,18 13,15 Z"
      fill="#1a1010"
      opacity="0.85"
    />
    {/* Twarz w cieniu */}
    <path
      d="M15,15 Q15,13 20,13 Q25,13 25,15 L25,19 Q25,22 22,22 L18,22 Q15,22 15,19 Z"
      fill="#e0c4a0"
      stroke="#2a1408"
      strokeWidth="0.5"
    />
    {/* Oczy */}
    <circle cx="18" cy="17" r="0.7" fill="#2a1408" />
    <circle cx="22" cy="17" r="0.7" fill="#2a1408" />
    {/* Usta */}
    <path d="M19,20 Q20,20.5 21,20" stroke="#5a3020" strokeWidth="0.5" fill="none" strokeLinecap="round" />
    {/* Sznurek kaptura */}
    <circle cx="17" cy="25" r="0.8" fill="#c9a961" stroke="#6a4818" strokeWidth="0.4" />
    <circle cx="23" cy="25" r="0.8" fill="#c9a961" stroke="#6a4818" strokeWidth="0.4" />
  </svg>
);

const CharmToken = ({ size = 32 }) => (
  <svg width={size} height={size} viewBox="0 0 40 40">
    {/* Poświata magiczna */}
    <circle cx="20" cy="23" r="12" fill="#e8d470" opacity="0.1" />
    {/* Łańcuszek u góry */}
    <circle cx="20" cy="5" r="1.3" fill="none" stroke="#c9a961" strokeWidth="1" />
    <path d="M19,6 L18,9 M21,6 L22,9" stroke="#c9a961" strokeWidth="1" />
    {/* Zawieszka/uchwyt */}
    <rect x="17" y="8" width="6" height="3" rx="0.8" fill="#9a7b3e" stroke="#3a2610" strokeWidth="0.8" />
    <rect x="18" y="8.5" width="4" height="0.5" fill="#e8c478" opacity="0.7" />
    {/* Kropla/medalion */}
    <path
      d="M20,11 Q11,17 11,27 Q11,35 20,35 Q29,35 29,27 Q29,17 20,11 Z"
      fill="#d4a040"
      stroke="#5a3810"
      strokeWidth="1.3"
    />
    {/* Górny cień */}
    <path
      d="M20,11 Q13,16 12,24"
      stroke="#6a4820"
      strokeWidth="1"
      fill="none"
      opacity="0.5"
    />
    {/* Wewnętrzny kamień */}
    <ellipse cx="20" cy="25" rx="5" ry="7" fill="#f5d485" stroke="#7a5a20" strokeWidth="0.8" />
    <ellipse cx="18.5" cy="22" rx="2" ry="3" fill="#fff4c8" opacity="0.6" />
    {/* Runa/znak */}
    <path d="M20,22 L20,28 M18,24 L22,24" stroke="#6a4818" strokeWidth="1" strokeLinecap="round" />
    {/* Odblask */}
    <path d="M15,15 Q12,20 12,26" stroke="#fff" strokeWidth="1" fill="none" opacity="0.4" />
  </svg>
);

const WitchTile = ({ size = 32 }) => (
  <svg width={size} height={size} viewBox="0 0 40 40">
    {/* Zewnętrzny łuk */}
    <path
      d="M6,37 L6,16 Q6,5 20,5 Q34,5 34,16 L34,37 Z"
      fill="#d8c8a4"
      stroke="#4a3418"
      strokeWidth="1.5"
    />
    {/* Wewnętrzny łuk/rama ozdobna */}
    <path
      d="M9,35 L9,17 Q9,8 20,8 Q31,8 31,17 L31,35 Z"
      fill="#3a2a38"
      stroke="#1a0a20"
      strokeWidth="1"
    />
    {/* Zdobienia rogów */}
    <circle cx="8" cy="14" r="0.8" fill="#c9a961" />
    <circle cx="32" cy="14" r="0.8" fill="#c9a961" />
    <circle cx="8" cy="33" r="0.8" fill="#c9a961" />
    <circle cx="32" cy="33" r="0.8" fill="#c9a961" />
    {/* Portret: kapelusz czarownicy */}
    <path d="M14,13 Q14,14 13,15 L15,15 L20,6 L25,15 L27,15 Q26,14 26,13 L27,12 L13,12 Z" fill="#1a0a24" stroke="#0a0410" strokeWidth="0.6" />
    {/* Głowa */}
    <circle cx="20" cy="17" r="3.5" fill="#e8cab0" stroke="#3a1810" strokeWidth="0.6" />
    {/* Włosy */}
    <path
      d="M16.5,17 Q15,22 16,27 M23.5,17 Q25,22 24,27"
      stroke="#5a2818"
      strokeWidth="1.5"
      fill="none"
      strokeLinecap="round"
    />
    {/* Oczy */}
    <circle cx="18.5" cy="17" r="0.5" fill="#2a1408" />
    <circle cx="21.5" cy="17" r="0.5" fill="#2a1408" />
    {/* Szata */}
    <path
      d="M14,22 L14,35 L26,35 L26,22 Q23,20 20,20 Q17,20 14,22 Z"
      fill="#4a2a58"
      stroke="#1a0a20"
      strokeWidth="0.8"
    />
    {/* Wisiorek */}
    <circle cx="20" cy="25" r="1.2" fill="#c9a961" stroke="#6a4818" strokeWidth="0.5" />
  </svg>
);

const MoonMarker = ({ phase = "full", size = 32 }) => (
  <svg width={size} height={size} viewBox="0 0 40 40">
    {/* Gruba obrączka */}
    <circle cx="20" cy="20" r="15" fill="none" stroke="#4a6ea0" strokeWidth="3.5" />
    <circle cx="20" cy="20" r="15" fill="none" stroke="#a8c0e8" strokeWidth="0.8" />
    {/* Księżyc wewnątrz — półksiężyc */}
    <circle cx="20" cy="20" r="11" fill="#e8ecf5" opacity="0.25" />
    <path
      d="M16,11 Q10,15 10,22 Q10,29 16,31 Q10,27 10,22 Q10,17 16,11 Z"
      fill="#4a6ea0"
      opacity="0.5"
    />
    {/* Gwiazdki */}
    <circle cx="13" cy="14" r="0.5" fill="#fff" />
    <circle cx="27" cy="18" r="0.5" fill="#fff" />
    <circle cx="25" cy="28" r="0.5" fill="#fff" />
  </svg>
);

const SeasonMarker = ({ size = 32 }) => (
  <svg width={size} height={size} viewBox="0 0 40 40">
    {/* Gruba obrączka */}
    <circle cx="20" cy="20" r="15" fill="none" stroke="#8a6820" strokeWidth="3.5" />
    <circle cx="20" cy="20" r="15" fill="none" stroke="#f0d898" strokeWidth="0.8" />
    {/* Słońce wewnątrz */}
    <circle cx="20" cy="20" r="11" fill="#e8c478" opacity="0.25" />
    <circle cx="20" cy="20" r="5" fill="#e8c478" opacity="0.8" stroke="#8a6820" strokeWidth="0.6" />
    {/* Promienie */}
    <g stroke="#c9a961" strokeWidth="1" strokeLinecap="round">
      <line x1="20" y1="9" x2="20" y2="11" />
      <line x1="20" y1="29" x2="20" y2="31" />
      <line x1="9" y1="20" x2="11" y2="20" />
      <line x1="29" y1="20" x2="31" y2="20" />
      <line x1="12" y1="12" x2="13.5" y2="13.5" />
      <line x1="26.5" y1="26.5" x2="28" y2="28" />
      <line x1="28" y1="12" x2="26.5" y2="13.5" />
      <line x1="13.5" y1="26.5" x2="12" y2="28" />
    </g>
  </svg>
);

const ProcessBag = ({ size = 32 }) => (
  <svg width={size} height={size} viewBox="0 0 40 40">
    {/* Worek (szeroki, pękaty) */}
    <path
      d="M9,15 Q9,13 11,12 L29,12 Q31,13 31,15 L33,32 Q33,37 28,37 L12,37 Q7,37 7,32 Z"
      fill="#c8b880"
      stroke="#4a3820"
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
    {/* Zaciągnięty węzeł u góry */}
    <path
      d="M9,15 Q10,10 13,11 M31,15 Q30,10 27,11"
      stroke="#3a2410"
      strokeWidth="1.5"
      fill="none"
      strokeLinecap="round"
    />
    {/* Fałdki od zaciskania */}
    <path d="M13,12 L13,9 M16,11 L16,7 M20,11 L20,6 M24,11 L24,7 M27,12 L27,9" stroke="#5a4828" strokeWidth="1" fill="none" strokeLinecap="round" />
    {/* Dwa sznurki zwisające */}
    <path d="M16,7 Q14,4 15,3" stroke="#3a2410" strokeWidth="1" fill="none" strokeLinecap="round" />
    <path d="M24,7 Q26,4 25,3" stroke="#3a2410" strokeWidth="1" fill="none" strokeLinecap="round" />
    {/* Fałdy w materiale */}
    <path d="M12,22 Q20,24 28,22" stroke="#8a7048" strokeWidth="0.7" fill="none" opacity="0.7" />
    <path d="M11,28 Q20,30 29,28" stroke="#8a7048" strokeWidth="0.7" fill="none" opacity="0.7" />
    <path d="M13,18 Q15,19 13,21" stroke="#8a7048" strokeWidth="0.5" fill="none" opacity="0.6" />
    <path d="M27,18 Q25,19 27,21" stroke="#8a7048" strokeWidth="0.5" fill="none" opacity="0.6" />
    {/* Symbol (trójkąt sądowy) */}
    <path d="M20,22 L23,27 L17,27 Z" fill="none" stroke="#3a2410" strokeWidth="1" strokeLinejoin="round" opacity="0.7" />
    <path d="M20,24 L20,25.5" stroke="#3a2410" strokeWidth="0.8" opacity="0.8" />
    <circle cx="20" cy="26.3" r="0.3" fill="#3a2410" opacity="0.8" />
  </svg>
);

const HunterDie = ({ size = 32 }) => (
  <svg width={size} height={size} viewBox="0 0 40 40">
    {/* Bryła 3D kości — izometryczna */}
    <path d="M20,6 L34,12 L34,30 L20,36 L6,30 L6,12 Z" fill="#f5ecd3" stroke="#3a2410" strokeWidth="1.3" />
    {/* Górna faseta */}
    <path d="M20,6 L34,12 L20,18 L6,12 Z" fill="#e4d4a8" stroke="#3a2410" strokeWidth="1.1" />
    {/* Prawa faseta */}
    <path d="M20,18 L34,12 L34,30 L20,36 Z" fill="#b8a470" stroke="#3a2410" strokeWidth="1.1" />
    {/* Lewa faseta */}
    <path d="M20,18 L6,12 L6,30 L20,36 Z" fill="#d4c488" stroke="#3a2410" strokeWidth="0.6" opacity="0.8" />
    {/* Wartość na górze */}
    <text x="20" y="14" textAnchor="middle" fontSize="6" fontWeight="bold" fill="#3a2410" fontFamily="Cinzel, serif">+1</text>
    {/* Wartość na prawej ściance */}
    <text x="26" y="26" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#3a2410" fontFamily="Cinzel, serif">3</text>
    {/* Wartość na lewej ściance */}
    <text x="13" y="25" textAnchor="middle" fontSize="6" fontWeight="bold" fill="#3a2410" fontFamily="Cinzel, serif" opacity="0.7">2</text>
  </svg>
);

const ActionCard = ({ size = 32 }) => (
  <svg width={size} height={size} viewBox="0 0 40 40">
    {/* Tło karty */}
    <rect x="9" y="4" width="22" height="32" rx="2.5" fill="#1a1035" stroke="#c9a961" strokeWidth="1.5" />
    {/* Wewnętrzna ramka */}
    <rect x="11" y="6" width="18" height="28" rx="1.5" fill="none" stroke="#c9a961" strokeWidth="0.5" opacity="0.6" />
    {/* Ikona Akcji (okrąg z symbolem) */}
    <circle cx="20" cy="13" r="4" fill="#2a1d50" stroke="#c9a961" strokeWidth="1.2" />
    <circle cx="20" cy="13" r="1.5" fill="#c9a961" />
    {/* Linie tekstu */}
    <rect x="13" y="20" width="14" height="0.8" fill="#c9a961" opacity="0.7" />
    <rect x="13" y="22.5" width="12" height="0.8" fill="#c9a961" opacity="0.6" />
    <rect x="13" y="25" width="13" height="0.8" fill="#c9a961" opacity="0.5" />
    {/* Dolna ikona bonus */}
    <circle cx="20" cy="30" r="2" fill="none" stroke="#c9a961" strokeWidth="0.8" opacity="0.6" />
  </svg>
);

// === IKONY ZWIERZĄT (rozszerzenie Zmiennokształtność) ===

const AnimalIcon = ({ type, size = 32, color = "#4d7a5c" }) => {
  const stroke = "#1a2018";
  return (
    <svg width={size} height={size} viewBox="0 0 40 40">
      {type === "waz" && (
        <g>
          {/* Wąż — wężyk s-kształtny */}
          <path
            d="M8,28 Q12,24 16,26 Q22,30 26,26 Q30,22 32,26 Q34,29 32,32"
            fill="none"
            stroke={color}
            strokeWidth="4"
            strokeLinecap="round"
          />
          <path
            d="M8,28 Q12,24 16,26 Q22,30 26,26 Q30,22 32,26 Q34,29 32,32"
            fill="none"
            stroke={stroke}
            strokeWidth="1"
          />
          <path d="M6,27 Q7,28 8,28 L8,29 Q7,29 6,28 Z" fill={color} stroke={stroke} strokeWidth="0.8" />
          <circle cx="7" cy="27.5" r="0.5" fill={stroke} />
          <path d="M5,28 L6,28 L5.5,28.5 Z" fill="#c94a2a" />
          {/* Łuski */}
          <path d="M11,26.5 L13,26.5 M17,27.5 L19,27.5 M23,28.5 L25,28 M29,25.5 L31,26" stroke={stroke} strokeWidth="0.4" />
        </g>
      )}
      {type === "ropucha" && (
        <g>
          {/* Ropucha — pękate ciało */}
          <ellipse cx="20" cy="27" rx="11" ry="7" fill={color} stroke={stroke} strokeWidth="1.2" />
          {/* Brzuszek */}
          <ellipse cx="20" cy="30" rx="7" ry="3" fill="#c8d4a0" opacity="0.6" />
          {/* Oczy wyłupiaste */}
          <circle cx="15" cy="21" r="3" fill={color} stroke={stroke} strokeWidth="1" />
          <circle cx="25" cy="21" r="3" fill={color} stroke={stroke} strokeWidth="1" />
          <circle cx="15" cy="21" r="1.5" fill="#f5d485" />
          <circle cx="25" cy="21" r="1.5" fill="#f5d485" />
          <circle cx="15" cy="21" r="0.8" fill={stroke} />
          <circle cx="25" cy="21" r="0.8" fill={stroke} />
          {/* Nozdrza */}
          <circle cx="18" cy="25" r="0.4" fill={stroke} />
          <circle cx="22" cy="25" r="0.4" fill={stroke} />
          {/* Usta */}
          <path d="M14,28 Q20,30 26,28" stroke={stroke} strokeWidth="1" fill="none" strokeLinecap="round" />
          {/* Plamki */}
          <circle cx="12" cy="27" r="0.8" fill={stroke} opacity="0.5" />
          <circle cx="28" cy="26" r="0.8" fill={stroke} opacity="0.5" />
          <circle cx="18" cy="32" r="0.6" fill={stroke} opacity="0.5" />
        </g>
      )}
      {type === "koza" && (
        <g>
          {/* Ciało */}
          <ellipse cx="20" cy="26" rx="9" ry="5" fill={color} stroke={stroke} strokeWidth="1.2" />
          {/* Nogi */}
          <rect x="13" y="28" width="1.5" height="7" fill={color} stroke={stroke} strokeWidth="0.6" />
          <rect x="17" y="29" width="1.5" height="6" fill={color} stroke={stroke} strokeWidth="0.6" />
          <rect x="22" y="29" width="1.5" height="6" fill={color} stroke={stroke} strokeWidth="0.6" />
          <rect x="26" y="28" width="1.5" height="7" fill={color} stroke={stroke} strokeWidth="0.6" />
          {/* Głowa */}
          <path d="M28,22 Q32,22 32,26 Q32,29 28,29 L27,27 L27,23 Z" fill={color} stroke={stroke} strokeWidth="1" />
          {/* Rogi */}
          <path d="M29,22 Q30,18 28,16 M31,22 Q32,18 31,16" stroke={stroke} strokeWidth="1.2" fill="none" strokeLinecap="round" />
          {/* Broda */}
          <path d="M29,28 L28,31 L30,31 Z" fill={color} stroke={stroke} strokeWidth="0.6" />
          {/* Oko */}
          <circle cx="30" cy="25" r="0.6" fill={stroke} />
        </g>
      )}
      {type === "zajac" && (
        <g>
          {/* Długie uszy */}
          <ellipse cx="17" cy="9" rx="1.5" ry="5" fill={color} stroke={stroke} strokeWidth="1" transform="rotate(-10 17 9)" />
          <ellipse cx="22" cy="9" rx="1.5" ry="5" fill={color} stroke={stroke} strokeWidth="1" transform="rotate(8 22 9)" />
          {/* Wnętrze uszu */}
          <ellipse cx="17" cy="10" rx="0.6" ry="3" fill="#e8c4b8" transform="rotate(-10 17 10)" />
          <ellipse cx="22" cy="10" rx="0.6" ry="3" fill="#e8c4b8" transform="rotate(8 22 10)" />
          {/* Głowa */}
          <ellipse cx="20" cy="18" rx="5" ry="4.5" fill={color} stroke={stroke} strokeWidth="1.2" />
          {/* Tułów okrągły, przysiad */}
          <ellipse cx="20" cy="28" rx="8" ry="6" fill={color} stroke={stroke} strokeWidth="1.2" />
          {/* Oczy */}
          <circle cx="17.5" cy="17" r="0.8" fill={stroke} />
          <circle cx="22.5" cy="17" r="0.8" fill={stroke} />
          {/* Nos/pyszczek */}
          <circle cx="20" cy="20" r="0.6" fill="#c94a5e" />
          <path d="M20,20.5 L20,22 M19,22 L21,22" stroke={stroke} strokeWidth="0.5" strokeLinecap="round" />
          {/* Wąsy */}
          <path d="M17,21 L14,21 M17,22 L14,22.5 M23,21 L26,21 M23,22 L26,22.5" stroke={stroke} strokeWidth="0.3" />
          {/* Przednie łapki */}
          <ellipse cx="15" cy="31" rx="1.5" ry="2" fill={color} stroke={stroke} strokeWidth="0.6" />
          <ellipse cx="25" cy="31" rx="1.5" ry="2" fill={color} stroke={stroke} strokeWidth="0.6" />
          {/* Puszysty ogonek */}
          <circle cx="12" cy="26" r="2" fill="#f5ecd3" stroke={stroke} strokeWidth="0.6" />
        </g>
      )}
      {type === "lis" && (
        <g>
          {/* Ciało */}
          <ellipse cx="18" cy="25" rx="8" ry="4" fill={color} stroke={stroke} strokeWidth="1.2" />
          {/* Ogon puszysty */}
          <path d="M11,24 Q5,22 4,27 Q4,31 9,29 Q11,28 12,26 Z" fill={color} stroke={stroke} strokeWidth="1.2" />
          <path d="M5,27 Q4,30 7,29" fill="#f5ecd3" stroke={stroke} strokeWidth="0.6" />
          {/* Głowa z pyszczkiem */}
          <path d="M24,22 L31,20 L33,24 L30,26 L24,27 Z" fill={color} stroke={stroke} strokeWidth="1.2" strokeLinejoin="round" />
          {/* Pyszczek spiczasty */}
          <path d="M31,23 L34,23.5 L32,25 Z" fill={color} stroke={stroke} strokeWidth="1" />
          <circle cx="33.5" cy="23.5" r="0.6" fill={stroke} />
          {/* Uszy spiczaste */}
          <path d="M25,22 L24,17 L27,20 Z" fill={color} stroke={stroke} strokeWidth="1" />
          <path d="M29,21 L29,16 L32,20 Z" fill={color} stroke={stroke} strokeWidth="1" />
          <path d="M25.5,20.5 L25,18.5 L26.5,20 Z" fill="#2a1408" />
          <path d="M29.5,19.5 L29.5,17.5 L31,19.5 Z" fill="#2a1408" />
          {/* Oko */}
          <circle cx="28" cy="22.5" r="0.7" fill={stroke} />
          {/* Nogi */}
          <rect x="13" y="28" width="1.5" height="6" fill={color} stroke={stroke} strokeWidth="0.6" />
          <rect x="17" y="29" width="1.5" height="5" fill={color} stroke={stroke} strokeWidth="0.6" />
          <rect x="22" y="28" width="1.5" height="6" fill={color} stroke={stroke} strokeWidth="0.6" />
          <rect x="25" y="28" width="1.5" height="6" fill={color} stroke={stroke} strokeWidth="0.6" />
        </g>
      )}
      {type === "wiewiorka" && (
        <g>
          {/* Duży puszysty ogon */}
          <path
            d="M6,24 Q2,18 6,12 Q12,8 14,14 Q14,18 10,20 Q8,22 8,25 Z"
            fill={color}
            stroke={stroke}
            strokeWidth="1.2"
          />
          <path d="M7,15 Q5,17 7,20" stroke="#f5ecd3" strokeWidth="0.8" fill="none" />
          {/* Ciało w przysiadzie */}
          <ellipse cx="20" cy="26" rx="6" ry="7" fill={color} stroke={stroke} strokeWidth="1.2" />
          {/* Głowa */}
          <circle cx="23" cy="17" r="4.5" fill={color} stroke={stroke} strokeWidth="1.2" />
          {/* Uszy z kitkami */}
          <path d="M20,14 L19,10 L22,13 Z" fill={color} stroke={stroke} strokeWidth="0.8" />
          <path d="M26,14 L27,10 L25,13 Z" fill={color} stroke={stroke} strokeWidth="0.8" />
          {/* Oczy */}
          <circle cx="22" cy="16" r="0.7" fill={stroke} />
          <circle cx="25" cy="16" r="0.7" fill={stroke} />
          {/* Nos */}
          <circle cx="23.5" cy="19" r="0.6" fill="#c94a5e" />
          {/* Żołądź w łapkach */}
          <ellipse cx="19" cy="28" rx="2" ry="2.5" fill="#8a5828" stroke={stroke} strokeWidth="0.6" />
          <ellipse cx="19" cy="26" rx="2" ry="1" fill="#5a3818" stroke={stroke} strokeWidth="0.4" />
          {/* Brzuszek */}
          <ellipse cx="20" cy="28" rx="3" ry="3" fill="#f5ecd3" opacity="0.4" />
        </g>
      )}
      {type === "kot" && (
        <g>
          {/* Ciało siedzącego kota */}
          <path d="M14,20 Q14,13 20,13 Q26,13 26,20 L27,30 L25,34 L15,34 L13,30 Z" fill={color} stroke={stroke} strokeWidth="1.2" />
          {/* Uszy trójkątne */}
          <path d="M14,15 L11,9 L16,12 Z" fill={color} stroke={stroke} strokeWidth="1" />
          <path d="M26,15 L29,9 L24,12 Z" fill={color} stroke={stroke} strokeWidth="1" />
          <path d="M13,12 L14,10 L15,12 Z" fill="#c94a5e" />
          <path d="M27,12 L26,10 L25,12 Z" fill="#c94a5e" />
          {/* Głowa */}
          <circle cx="20" cy="18" r="5" fill={color} stroke={stroke} strokeWidth="1" />
          {/* Oczy zielone, szpareczki */}
          <ellipse cx="17.5" cy="17" rx="1" ry="2" fill="#a5d05a" stroke={stroke} strokeWidth="0.5" />
          <ellipse cx="22.5" cy="17" rx="1" ry="2" fill="#a5d05a" stroke={stroke} strokeWidth="0.5" />
          <path d="M17.5,16 L17.5,18 M22.5,16 L22.5,18" stroke={stroke} strokeWidth="0.6" />
          {/* Nos */}
          <path d="M19,20 L21,20 L20,21 Z" fill="#c94a5e" />
          {/* Wąsy */}
          <path d="M17,21 L13,20 M17,22 L13,22 M23,21 L27,20 M23,22 L27,22" stroke={stroke} strokeWidth="0.3" />
          {/* Ogon zawinięty */}
          <path d="M25,32 Q32,30 30,24 Q29,22 27,23" fill="none" stroke={color} strokeWidth="3" strokeLinecap="round" />
          <path d="M25,32 Q32,30 30,24 Q29,22 27,23" fill="none" stroke={stroke} strokeWidth="0.8" />
        </g>
      )}
      {type === "sowa" && (
        <g>
          {/* Skrzydła */}
          <path d="M10,22 Q6,16 10,10 Q14,14 14,20 Z" fill={color} stroke={stroke} strokeWidth="1" />
          <path d="M30,22 Q34,16 30,10 Q26,14 26,20 Z" fill={color} stroke={stroke} strokeWidth="1" />
          {/* Ciało */}
          <ellipse cx="20" cy="22" rx="8" ry="10" fill={color} stroke={stroke} strokeWidth="1.2" />
          {/* Cętki na brzuchu */}
          <path d="M16,22 L16,22 M20,24 L20,24 M24,22 L24,22 M18,27 L18,27 M22,27 L22,27" stroke={stroke} strokeWidth="1.2" strokeLinecap="round" />
          {/* Głowa (słup z uszami) */}
          <path d="M13,18 L12,10 L16,14 Z" fill={color} stroke={stroke} strokeWidth="1" />
          <path d="M27,18 L28,10 L24,14 Z" fill={color} stroke={stroke} strokeWidth="1" />
          {/* Twarz — tarczowa */}
          <circle cx="16" cy="17" r="4" fill="#f5ecd3" stroke={stroke} strokeWidth="1" />
          <circle cx="24" cy="17" r="4" fill="#f5ecd3" stroke={stroke} strokeWidth="1" />
          {/* Duże oczy */}
          <circle cx="16" cy="17" r="2.5" fill="#e8c478" />
          <circle cx="24" cy="17" r="2.5" fill="#e8c478" />
          <circle cx="16" cy="17" r="1.5" fill={stroke} />
          <circle cx="24" cy="17" r="1.5" fill={stroke} />
          <circle cx="16.5" cy="16.5" r="0.5" fill="#fff" />
          <circle cx="24.5" cy="16.5" r="0.5" fill="#fff" />
          {/* Dziób */}
          <path d="M19,19 L21,19 L20,22 Z" fill="#d4a040" stroke={stroke} strokeWidth="0.6" />
          {/* Nogi */}
          <path d="M17,31 L17,34 L19,34 M23,31 L23,34 L21,34" stroke={stroke} strokeWidth="1" fill="none" strokeLinecap="round" />
        </g>
      )}
    </svg>
  );
};

const OmenCard = ({ variant = "neutral", size = 40 }) => {
  const bg = variant === "negative" ? "#1a1025" : variant === "positive" ? "#f0e4c8" : "#2a1d44";
  const stroke = variant === "negative" ? "#0a0410" : variant === "positive" ? "#6a4818" : "#0a0820";
  const text = variant === "negative" ? "#c9a961" : variant === "positive" ? "#3a2810" : "#c9a961";
  return (
    <svg width={size} height={size} viewBox="0 0 40 40">
      {/* Karta */}
      <rect x="7" y="5" width="26" height="30" rx="2" fill={bg} stroke={stroke} strokeWidth="1.5" />
      {/* Okrąg księżycowy */}
      <circle cx="20" cy="14" r="5" fill="none" stroke={text} strokeWidth="1" />
      <path
        d={variant === "negative"
          ? "M20,9 Q24,11 24,14 Q24,17 20,19 Q23,17 23,14 Q23,11 20,9 Z"
          : variant === "positive"
          ? "M20,9 Q16,11 16,14 Q16,17 20,19 Q17,17 17,14 Q17,11 20,9 Z"
          : "M20,9 Q20,12 18,14 Q20,16 20,19 Q22,16 22,14 Q20,12 20,9 Z"}
        fill={text}
        opacity="0.7"
      />
      {/* Napis OMEN */}
      <text x="20" y="28" textAnchor="middle" fontSize="5" fill={text} fontFamily="Cinzel, serif" letterSpacing="1">
        OMEN
      </text>
      {/* Dekoracje */}
      <path d="M11,22 L29,22" stroke={text} strokeWidth="0.4" opacity="0.6" />
      <path d="M13,30 L27,30" stroke={text} strokeWidth="0.3" opacity="0.5" />
    </svg>
  );
};

// === KOLORY DLA ANIMAL LEADERÓW (ekspansja) ===
// zielony / pomarańczowy / fioletowy / szary
const ANIMAL_COLORS = {
  green: "#3d7044",
  orange: "#c87a28",
  purple: "#6a3a80",
  grey: "#6a6a70",
};

// ============ GLOSSARY / TERM DATABASE ============
// Definicje wszystkich elementów + ich odmiany dla auto-linkowania w tekście.

const GLOSSARY = {
  skladnik: {
    label: "Składnik",
    render: () => (
      <div className="flex gap-1 flex-wrap justify-center">
        {["jagoda", "czaszka", "ziola", "grzyb", "korzen"].map((t) => (
          <IngredientToken key={t} type={t} size={38} />
        ))}
      </div>
    ),
    desc: "Pentagonalny żeton w jednym z 5 rodzajów: Jagoda, Czaszka, Zioła, Grzyb, Korzeń. Podstawowy zasób — używany do warzenia Eliksirów i spełniania celów. Zbierasz go Akcją Zbierania lub podczas Ruchu.",
  },
  jagoda: {
    label: "Jagoda",
    render: () => <IngredientToken type="jagoda" size={72} />,
    desc: "Składnik w granatowym pentagonie z kiścią jagód. Jeden z 5 rodzajów.",
  },
  czaszka: {
    label: "Czaszka",
    render: () => <IngredientToken type="czaszka" size={72} />,
    desc: "Składnik w kościstym pentagonie z białą czaszką. Jeden z 5 rodzajów.",
  },
  ziola: {
    label: "Zioła",
    render: () => <IngredientToken type="ziola" size={72} />,
    desc: "Składnik w zielonym pentagonie z liściem. Jeden z 5 rodzajów.",
  },
  grzyb: {
    label: "Grzyb",
    render: () => <IngredientToken type="grzyb" size={72} />,
    desc: "Składnik w fioletowym pentagonie z grzybkiem. Jeden z 5 rodzajów.",
  },
  korzen: {
    label: "Korzeń",
    render: () => <IngredientToken type="korzen" size={72} />,
    desc: "Składnik w rdzawym pentagonie z korzeniem. Jeden z 5 rodzajów.",
  },
  skladnikKsiezycowy: {
    label: "Składnik Księżycowy",
    render: () => (
      <div className="flex gap-2 items-center">
        <IngredientToken type="ziola" size={48} />
        <MoonMarker size={48} />
      </div>
    ),
    desc: "Składnik leżący aktualnie obok znacznika Fazy Księżyca. Co Faza zmienia się, który rodzaj jest Księżycowy. Zbierając wszystkie przylegające Księżycowe na sąsiednim polu, dostajesz dodatkowo 1 z puli tego rodzaju.",
  },
  krysztal: {
    label: "Kryształ",
    render: () => <CrystalToken size={72} />,
    desc: "Specjalny różowy zasób. Może zastąpić dowolny Składnik, gdy musisz go WYDAĆ lub spełnić cel. NIE zastępuje, gdy Składnik ZDOBYWASZ. Zdobywasz z Wykopalisk Kryształów lub Umiejętności Wiedźm.",
  },
  eliksir: {
    label: "Eliksir",
    render: () => (
      <div className="flex gap-1 flex-wrap justify-center">
        {["slepota", "paraliz", "infekcja", "uspokajajacy", "latania", "milosny"].map((t) => (
          <ElixirBottle key={t} type={t} size={36} />
        ))}
      </div>
    ),
    desc: "Buteleczka z korkiem. Warzysz Akcją Warzenia z 3 Składników. Dwa typy: Lecznicze (do leczenia Chorych, 3 warianty) i Użytkowe (+3 pkt Wiedzy natychmiast lub efekt: Uspokajający, Maść Latania, Miłosny). Szczegóły w zakładce Zasady.",
  },
  wiedza: {
    label: "Punkty Wiedzy",
    render: () => (
      <div className="flex gap-2 items-center">
        <KnowledgeStar value={1} size={48} />
        <KnowledgeStar value={5} size={48} />
        <KnowledgeStar value={10} size={48} />
      </div>
    ),
    desc: "Waluta punktowa w kształcie gwiazdy w trzech nominałach: brązowa (1), srebrna (5), złota (10). Zdobywasz w trakcie gry — na koniec decydują o zwycięzcy. Nowa Septima to gracz z największą liczbą Wiedzy.",
  },
  lider: {
    label: "Lider",
    render: () => <LeaderFigure color="#4d7a5c" size={72} />,
    desc: "Twój główny pion w kolorze Zgromadzenia — sylwetka z kapturem. Porusza się po sześciokątnych obszarach planszy Głównej. Zbiera Składniki z pól przylegających. Zaczyna na brązowym lub złotym polu na skraju Miasta.",
  },
  lojalny: {
    label: "Lojalny Mieszkaniec",
    render: () => <MeepleFigure variant="loyal" playerColor="#4d7a5c" size={72} />,
    desc: "Pion w kolorze gracza — sylwetka human-like. Zaczynasz z 6 + 1 w Tłumie. Wysyłasz ich do Tłumu (Rekrutacja, Eliksir Miłosny), a stamtąd do Komnaty Procesowej, by bronić Wiedźmy. Głosy Tłumu = liczba twoich Lojalnych w Tłumie.",
  },
  wsciekly: {
    label: "Wściekły Mieszkaniec",
    render: () => <MeepleFigure variant="rabid" size={72} />,
    desc: "Czerwony pion w kształcie mieszkańca. Pojawia się na Chorych po Przygotowaniu Pory Roku i w Tłumie podczas Procesów (za każdą linię Wściekłego poniżej znacznika Podejrzeń). Głosuje przeciwko oskarżonej Wiedźmie.",
  },
  lowca: {
    label: "Łowca",
    render: () => <HunterFigure size={72} />,
    desc: "Bordowy pion w płaszczu z kapeluszem. Pięć Łowców krąży po Noktenburgu. Gdy zwiększasz Podejrzenie, Łowca z twojej Strefy może cię ścigać (rzut Kością Łowcy). Jeśli cię dopadnie — tracisz Wiedźmę lub 5 pkt Wiedzy.",
  },
  wiedzma: {
    label: "Wiedźma (kafel)",
    render: () => <WitchTile size={72} />,
    desc: "Kafel w kształcie łukowej bramy z portretem czarownicy. Każda Wiedźma ma unikalną Umiejętność uruchamianą w określonym momencie. Max 4 Wiedźmy w Zgromadzeniu. Pozyskujesz je jako Zwycięzca Procesu lub z nagród toru Chorych.",
  },
  zaklecie: {
    label: "Zaklęcie Pomyślności",
    render: () => <CharmToken size={72} />,
    desc: "Złoty wisiorek-amulet. Odrzuć, by przerzucić Kość Łowcy. Zyskujesz np. przez Bonus za Dopasowanie Akcji Leczenia. Każde niewykorzystane = 2 pkt Wiedzy na koniec gry — warto trzymać zapas.",
  },
  podejrzenie: {
    label: "Podejrzenie",
    render: () => (
      <div className="text-center">
        <Eye className="text-indigo-300 mx-auto mb-2" size={48} strokeWidth={1.5} />
        <div className="text-xs display text-amber-200/70">tor na lewo od planszy Gracza</div>
      </div>
    ),
    desc: `Twój poziom zagrożenia. Start na „2". Każde Dopasowanie Akcji = +1 Podejrzenie (Dopasowanie z Septimą = +2). Im wyżej, tym mocniej Łowca może cię dopaść. Na szczycie toru → Łowca wychodzi ci naprzeciw. Zmniejszasz Śpiewem, Eliksirem Uspokajającym lub Głosami Tłumu.`,
  },
  tlum: {
    label: "Tłum",
    render: () => (
      <div className="flex gap-1 items-end">
        <MeepleFigure variant="loyal" playerColor="#4d7a5c" size={36} />
        <MeepleFigure variant="loyal" playerColor="#c94a6a" size={36} />
        <MeepleFigure variant="rabid" size={36} />
        <MeepleFigure variant="loyal" playerColor="#4a7ac4" size={36} />
      </div>
    ),
    desc: "Obszar na planszy Głównej, gdzie stoją Lojalni Mieszkańcy graczy oraz Wściekli. Podczas Procesu wszyscy Mieszkańcy z Tłumu trafiają do worka i są losowani do Komnaty. Liczba twoich Lojalnych w Tłumie = Głosy Tłumu.",
  },
  komnata: {
    label: "Komnata Procesowa",
    render: () => (
      <div className="text-center">
        <WitchTile size={56} />
        <div className="text-[10px] display text-amber-200/70 mt-1">+ pola dla Mieszkańców</div>
      </div>
    ),
    desc: "Miejsce na planszy, gdzie sądzone są Wiedźmy. Pierwsza Komnata ma kafel Wiedźmy na górze + pola dla Mieszkańców z worka. Druga Komnata używana, jeśli Łowca pojma kolejną Wiedźmę. Wynik Procesu zależy od przewagi Lojalnych nad Wściekłymi w Komnacie.",
  },
  proces: {
    label: "Proces",
    render: () => <Gavel className="text-red-400 mx-auto" size={72} strokeWidth={1.5} />,
    desc: "Wydarzenie na koniec każdej Pory Roku: Mieszkańcy z Tłumu losowani do Komnaty głosują nad losem Wiedźmy. Więcej Lojalnych niż Wściekłych → sukces (Zwycięzca dostaje 3 pkt Wiedzy i może zabrać Wiedźmę). Max 2 Procesy na Porę Roku.",
  },
  worek: {
    label: "Worek Procesu",
    render: () => <ProcessBag size={72} />,
    desc: "Materiałowy woreczek. Podczas Procesu wrzucasz do niego wszystkich Mieszkańców z Tłumu (Lojalnych i Wściekłych), a potem losowo dobierasz do wypełnienia Komnaty Procesowej. Losowość decyduje o wyniku!",
  },
  fazaKsiezyca: {
    label: "Faza Księżyca",
    render: () => <MoonMarker size={72} />,
    desc: "Niebieska obrączka na torze Fazy Księżyca. Każda Pora Roku = 5 Faz. Każda Faza = 5 kroków (A: Wybór Akcji, B: Rozpatrzenie, C: Rzut Łowcy, D: Przemieszczenie Łowcy, E: Koniec). Obok znacznika leży aktualny Składnik Księżycowy.",
  },
  poraRoku: {
    label: "Pora Roku",
    render: () => <SeasonMarker size={72} />,
    desc: "Złota obrączka na torze Pór Roku. Jesień → Zima → Wiosna → Lato. Każda Pora Roku = 5 Faz Księżyca + Proces. Po Procesie Lata — koniec gry. Gdy przesuwa się na Zimę/Lato, Łowca z tego pola trafia na pustą Chatę.",
  },
  koscLowcy: {
    label: "Kość Łowcy",
    render: () => <HunterDie size={72} />,
    desc: "Biała kość. Rzucasz nią w kroku C, jeśli masz Aktywnego Łowcę w swojej Strefie i zwiększyłeś Podejrzenie. Suma rzutu + Podejrzenie = liczba pól, o ile Łowca zbliży się do twojego Lidera. Odrzuć Zaklęcie Pomyślności, by przerzucić.",
  },
  kartaAkcji: {
    label: "Karta Akcji",
    render: () => <ActionCard size={72} />,
    desc: "9 kart w twoim kolorze (8 w Podstawowym wariancie). Każda ma Główną Umiejętność + Bonus za Dopasowanie. W kroku A wybierasz jedną jednocześnie z innymi graczami. Zagrane karty idą na stos odrzuconych — odzyskujesz je na koniec Pory Roku.",
  },
  chory: {
    label: "Chory (żeton)",
    render: () => (
      <div className="flex gap-1">
        <SickToken type="niewidomy" flag="yellow" size={44} />
        <SickToken type="sparalizowany" flag="blue" size={44} />
        <SickToken type="zainfekowany" flag="yellow" size={44} />
      </div>
    ),
    desc: "Pentagon z flagą i symbolem choroby. Trzy typy: Niewidomy, Sparaliżowany, Zainfekowany. Leczysz go Środkiem Leczniczym odpowiedniego typu (Akcja Leczenia), awansując na torze Chorych. Flaga wskazuje na którym polu Miasta leży.",
  },
  niewidomy: {
    label: "Niewidomy",
    render: () => <SickToken type="niewidomy" flag="yellow" size={72} />,
    desc: "Chory leczony Środkiem na Ślepotę. Tor nagród: 1 → −1 Podejrz., 2 → Maść Latania, 3 → Eliksir Uspokajający, 4 → 2 Eliksiry Użytkowe, 5 → Wiedźma.",
  },
  sparalizowany: {
    label: "Sparaliżowany",
    render: () => <SickToken type="sparalizowany" flag="blue" size={72} />,
    desc: "Chory leczony Środkiem na Paraliż. Tor nagród: 1 → −1 Podejrz., 2 → 2 Składniki, 3 → 2 Kryształy, 4 → 3 Kryształy, 5 → Wiedźma.",
  },
  zainfekowany: {
    label: "Zainfekowany",
    render: () => <SickToken type="zainfekowany" flag="yellow" size={72} />,
    desc: "Chory leczony Środkiem na Infekcję. Tor nagród: 1 → −1 Podejrz., 2 → 1 Lojalny do Tłumu, 3 → 2 Lojalnych do Tłumu, 4 → 2 Lojalnych z Tłumu do Komnaty, 5 → Wiedźma.",
  },
  zgromadzenie: {
    label: "Zgromadzenie",
    render: () => (
      <div className="flex gap-1">
        <WitchTile size={40} />
        <WitchTile size={40} />
        <WitchTile size={40} />
        <WitchTile size={40} />
      </div>
    ),
    desc: "Środek twojej planszy Gracza — tam stoją kafle Wiedźm twojego kultu (max 4). Ich Umiejętności aktywują się w określonych momentach. Zaczynasz z 2 Wiedźmami (Podstawowy) i dobierasz kolejne jako Zwycięzca Procesów.",
  },
  dopasowanie: {
    label: "Dopasowanie",
    render: () => (
      <div className="text-center">
        <div className="flex gap-2 items-center justify-center mb-2">
          <ActionCard size={44} />
          <span className="text-amber-300 text-2xl">=</span>
          <ActionCard size={44} />
        </div>
      </div>
    ),
    desc: "Gdy ty i inny gracz (lub znacznik Akcji Septimy) wybierzecie tę samą Akcję. Aktywujesz wtedy Bonus za Dopasowanie, ale +1 Podejrzenie (Septima → +2). Dopasowanie Śpiewu nie zwiększa Podejrzenia.",
  },
  chata: {
    label: "Chata Łowcy",
    render: () => (
      <div className="text-center">
        <HunterFigure size={56} />
        <div className="text-[10px] display text-amber-200/70 mt-1">1 z 6 Chat (1–6)</div>
      </div>
    ),
    desc: "6 Chat ponumerowanych 1–6 na skraju Miasta. W każdej może stać Łowca (aktywny lub leżący = nieaktywny). Każda Chata należy do jednej Strefy. Gdy zwiększasz Podejrzenie, Łowca z Chaty w twojej Strefie może cię ścigać.",
  },
};

// Mapa odmian polskich → klucz w GLOSSARY. Dłuższe frazy najpierw (w regexie sortujemy).
const TERM_ALIASES = [
  // Frazy wielowyrazowe (najdłuższe pierwsze)
  ["Składnik Księżycowy", "skladnikKsiezycowy"],
  ["Składnika Księżycowego", "skladnikKsiezycowy"],
  ["Składniki Księżycowe", "skladnikKsiezycowy"],
  ["Składników Księżycowych", "skladnikKsiezycowy"],
  ["Składnikiem Księżycowym", "skladnikKsiezycowy"],
  ["Zaklęcie Pomyślności", "zaklecie"],
  ["Zaklęcia Pomyślności", "zaklecie"],
  ["Zaklęć Pomyślności", "zaklecie"],
  ["Zaklęciem Pomyślności", "zaklecie"],
  ["Komnata Procesowa", "komnata"],
  ["Komnaty Procesowej", "komnata"],
  ["Komnacie Procesowej", "komnata"],
  ["Komnatą Procesową", "komnata"],
  ["Komnat Procesowych", "komnata"],
  ["Komnatach Procesowych", "komnata"],
  ["Pierwszej Komnacie Procesowej", "komnata"],
  ["Drugiej Komnacie Procesowej", "komnata"],
  ["Faza Księżyca", "fazaKsiezyca"],
  ["Fazy Księżyca", "fazaKsiezyca"],
  ["Fazę Księżyca", "fazaKsiezyca"],
  ["Fazie Księżyca", "fazaKsiezyca"],
  ["Pora Roku", "poraRoku"],
  ["Pory Roku", "poraRoku"],
  ["Porze Roku", "poraRoku"],
  ["Porę Roku", "poraRoku"],
  ["Pór Roku", "poraRoku"],
  ["Kość Łowcy", "koscLowcy"],
  ["Kością Łowcy", "koscLowcy"],
  ["Kości Łowcy", "koscLowcy"],
  ["Karta Akcji", "kartaAkcji"],
  ["Karty Akcji", "kartaAkcji"],
  ["Kartę Akcji", "kartaAkcji"],
  ["Kart Akcji", "kartaAkcji"],
  ["Lojalny Mieszkaniec", "lojalny"],
  ["Lojalnego Mieszkańca", "lojalny"],
  ["Lojalnych Mieszkańców", "lojalny"],
  ["Lojalnymi Mieszkańcami", "lojalny"],
  ["Wściekły Mieszkaniec", "wsciekly"],
  ["Wściekłego Mieszkańca", "wsciekly"],
  ["Wściekłych Mieszkańców", "wsciekly"],
  ["Wścieklich Mieszkańców", "wsciekly"],
  ["Chata Łowcy", "chata"],
  ["Chacie Łowcy", "chata"],
  ["Chaty Łowcy", "chata"],
  ["Chat Łowców", "chata"],
  ["Worek Procesu", "worek"],
  ["Worka Procesu", "worek"],
  ["Woreczek Procesu", "worek"],
  ["Woreczka Procesu", "worek"],
  ["Woreczku Procesu", "worek"],
  // Pojedyncze słowa
  ["Składnik", "skladnik"],
  ["Składnika", "skladnik"],
  ["Składnikowi", "skladnik"],
  ["Składnikiem", "skladnik"],
  ["Składniku", "skladnik"],
  ["Składniki", "skladnik"],
  ["Składników", "skladnik"],
  ["Składnikom", "skladnik"],
  ["Składnikami", "skladnik"],
  ["Składnikach", "skladnik"],
  ["Jagoda", "jagoda"],
  ["Jagody", "jagoda"],
  ["Jagodę", "jagoda"],
  ["Jagód", "jagoda"],
  ["Jagodą", "jagoda"],
  ["Czaszka", "czaszka"],
  ["Czaszki", "czaszka"],
  ["Czaszkę", "czaszka"],
  ["Czaszek", "czaszka"],
  ["Czaszką", "czaszka"],
  ["Zioła", "ziola"],
  ["Zioł", "ziola"],
  ["Ziołami", "ziola"],
  ["Grzyb", "grzyb"],
  ["Grzyba", "grzyb"],
  ["Grzyby", "grzyb"],
  ["Grzybów", "grzyb"],
  ["Grzybem", "grzyb"],
  ["Grzybami", "grzyb"],
  ["Korzeń", "korzen"],
  ["Korzenia", "korzen"],
  ["Korzenie", "korzen"],
  ["Korzeni", "korzen"],
  ["Korzeniem", "korzen"],
  ["Kryształ", "krysztal"],
  ["Kryształa", "krysztal"],
  ["Kryształu", "krysztal"],
  ["Kryształy", "krysztal"],
  ["Kryształów", "krysztal"],
  ["Kryształem", "krysztal"],
  ["Kryształami", "krysztal"],
  ["Eliksir", "eliksir"],
  ["Eliksira", "eliksir"],
  ["Eliksiru", "eliksir"],
  ["Eliksiry", "eliksir"],
  ["Eliksirów", "eliksir"],
  ["Eliksirem", "eliksir"],
  ["Eliksirze", "eliksir"],
  ["Eliksirami", "eliksir"],
  ["Wiedzy", "wiedza"],
  ["Wiedzę", "wiedza"],
  ["Wiedzą", "wiedza"],
  ["Lider", "lider"],
  ["Lidera", "lider"],
  ["Liderem", "lider"],
  ["Liderze", "lider"],
  ["Liderów", "lider"],
  ["Liderami", "lider"],
  ["Lojalny", "lojalny"],
  ["Lojalnego", "lojalny"],
  ["Lojalnym", "lojalny"],
  ["Lojalnych", "lojalny"],
  ["Lojalni", "lojalny"],
  ["Lojalnymi", "lojalny"],
  ["Wściekły", "wsciekly"],
  ["Wściekłego", "wsciekly"],
  ["Wściekłym", "wsciekly"],
  ["Wściekłych", "wsciekly"],
  ["Wścieklich", "wsciekly"],
  ["Wściekli", "wsciekly"],
  ["Wściekłymi", "wsciekly"],
  ["Łowca", "lowca"],
  ["Łowcy", "lowca"],
  ["Łowcę", "lowca"],
  ["Łowcą", "lowca"],
  ["Łowców", "lowca"],
  ["Łowcom", "lowca"],
  ["Łowcami", "lowca"],
  ["Wiedźma", "wiedzma"],
  ["Wiedźmy", "wiedzma"],
  ["Wiedźmę", "wiedzma"],
  ["Wiedźmą", "wiedzma"],
  ["Wiedźm", "wiedzma"],
  ["Wiedźmie", "wiedzma"],
  ["Wiedźmami", "wiedzma"],
  ["Wiedźmom", "wiedzma"],
  ["Podejrzenie", "podejrzenie"],
  ["Podejrzenia", "podejrzenie"],
  ["Podejrzeniu", "podejrzenie"],
  ["Podejrzeniem", "podejrzenie"],
  ["Podejrzeń", "podejrzenie"],
  ["Tłum", "tlum"],
  ["Tłumu", "tlum"],
  ["Tłumie", "tlum"],
  ["Tłumem", "tlum"],
  ["Proces", "proces"],
  ["Procesu", "proces"],
  ["Procesy", "proces"],
  ["Procesów", "proces"],
  ["Procesie", "proces"],
  ["Procesem", "proces"],
  ["Procesami", "proces"],
  ["Chory", "chory"],
  ["Chorego", "chory"],
  ["Chorzy", "chory"],
  ["Chorych", "chory"],
  ["Chorym", "chory"],
  ["Chorymi", "chory"],
  ["Niewidomy", "niewidomy"],
  ["Niewidomego", "niewidomy"],
  ["Niewidomych", "niewidomy"],
  ["Sparaliżowany", "sparalizowany"],
  ["Sparaliżowanego", "sparalizowany"],
  ["Sparaliżowanych", "sparalizowany"],
  ["Zainfekowany", "zainfekowany"],
  ["Zainfekowanego", "zainfekowany"],
  ["Zainfekowanych", "zainfekowany"],
  ["Zakażonego", "zainfekowany"],
  ["Zakażonym", "zainfekowany"],
  ["Zgromadzenie", "zgromadzenie"],
  ["Zgromadzeniu", "zgromadzenie"],
  ["Zgromadzenia", "zgromadzenie"],
  ["Zgromadzeń", "zgromadzenie"],
  ["Dopasowanie", "dopasowanie"],
  ["Dopasowania", "dopasowanie"],
  ["Dopasowaną", "dopasowanie"],
  ["Dopasowaniu", "dopasowanie"],
  ["Dopasowania", "dopasowanie"],
];

// Zbuduj mapę alias → klucz i regex
const ALIAS_TO_KEY = Object.fromEntries(TERM_ALIASES);
const SORTED_ALIASES = TERM_ALIASES
  .map(([a]) => a)
  .sort((a, b) => b.length - a.length);

function escapeRegex(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

// Polish-aware word boundary: nie poprzedzone/nie następowane literą unicode
const TERM_PATTERN = `(?<![\\p{L}])(${SORTED_ALIASES.map(escapeRegex).join("|")})(?![\\p{L}])`;

function linkifyText(text) {
  if (typeof text !== "string" || !text) return [text];
  const regex = new RegExp(TERM_PATTERN, "gu");
  const parts = [];
  let last = 0;
  let m;
  while ((m = regex.exec(text)) !== null) {
    if (m.index > last) parts.push(text.slice(last, m.index));
    parts.push({ term: true, alias: m[1], key: ALIAS_TO_KEY[m[1]] });
    last = m.index + m[1].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts;
}

// ============ DATA ============

const SEASONS = [
  { id: 1, name: "Jesień", Icon: Leaf, color: "text-amber-400" },
  { id: 2, name: "Zima", Icon: Snowflake, color: "text-sky-300" },
  { id: 3, name: "Wiosna", Icon: Flower2, color: "text-emerald-400" },
  { id: 4, name: "Lato", Icon: Sun, color: "text-yellow-300" },
];

function getSickCount(players) {
  if (players === "solo") return 4;
  return { 2: 4, 3: 5, 4: 6 }[players] || 5;
}

function getProcessSlots(players) {
  // pola w Komnacie Procesowej wypełniane od lewej
  if (players === "solo") return 3;
  return { 2: 3, 3: 5, 4: 7 }[players] || 5;
}

function getSetupCommon(variant, players, expansions = {}) {
  const isFull = variant === "full";
  const sickCount = getSickCount(players);
  const playerCountText = players === "solo" ? "solo" : `${players} osoby`;

  const steps = [
    {
      title: "Plansza Główna",
      desc: isFull
        ? "Połóż planszę na środku, stroną Wariantu Pełnego ku górze (ta Z symbolem trykwetry w prawym górnym rogu)."
        : "Połóż planszę na środku, stroną Wariantu Podstawowego ku górze (ta BEZ symbolu trykwetry w prawym górnym rogu).",
    },
    {
      title: "Tory czasu",
      desc: "Znacznik Pory Roku → pole Jesieni (pierwsze). Znacznik Fazy Księżyca → pierwsze pole toru Fazy. Losowo umieść po 1 Składniku Księżycowym na każdym polu między polami Fazy.",
    },
    {
      title: "Łowcy",
      desc: "3 pionki Łowców na Chatach o numerach 1, 3 i 5. Znacznik Łowcy na polach Zimy (2. pole) oraz Lata (4. pole) na torze Pór Roku.",
    },
    {
      title: "Znacznik Kroku Tury",
      desc: "Umieść go na polu A na torze Kroków Tury.",
    },
    {
      title: "Plansza Eliksirów",
      desc: "Połóż w pobliżu planszy Głównej. Utwórz osobne stosy dla każdego rodzaju Eliksiru na odpowiednich polach.",
    },
    {
      title: "Wspólna pula",
      desc: "Składniki, Kryształy, punkty Wiedzy, Zaklęcia Pomyślności i piony Wściekłych Mieszkańców — wszystko obok planszy.",
    },
    {
      title: "Żetony Chorych",
      desc: `Potasuj 6 żetonów Chorych i utwórz zakryty stos. Dobierz ${sickCount} żetonów (gracie w ${playerCountText}).`,
    },
    {
      title: "Umieszczenie Chorych",
      desc: "Na planszy są obszary z żółtą lub niebieską flagą (1–6). Pierwszy żeton → pole z pasującym kolorem flagi o najniższym numerze. Kolejne zgodnie z ruchem wskazówek zegara, na pola z pasującym kolorem flagi i najniższym numerem spośród wolnych.",
    },
    {
      title: "Pierwsza Komnata Procesowa",
      desc: 'Potasuj kafle Wiedźm, utwórz zakryty stos po prawej planszy Głównej, obok Pierwszej Komnaty. Odkryj wierzchni kafel i umieść go w Pierwszej Komnacie. Pusty woreczek Procesu połóż obok Tłumu. Arkusz Pomocy Procesu i Punktacji obok planszy — stroną „Rozpatrzenie Procesu" ku górze.',
    },
    {
      title: "Akcje Septimy",
      desc:
        players === 2
          ? "Najpierw połóż Nakładkę Septimy na obszarze Septimy (dla 2 graczy). Pomieszaj znaczniki Akcji Septimy, utwórz zakryty stos i odkryj dwa wierzchnie znaczniki — umieść je na dwóch polach Akcji Septimy."
          : "Pomieszaj znaczniki Akcji Septimy i utwórz zakryty stos na obszarze Septimy. Odkryj dwa wierzchnie znaczniki i umieść je na dwóch polach Akcji Septimy.",
    },
    {
      title: "Talia Prologu i kość Łowcy",
      desc: "Potasuj karty Prologu — zakryta talia obok planszy. Kość Łowcy też połóż w pobliżu.",
    },
  ];

  if (isFull) {
    steps.push(
      {
        title: "Kafle Budynków",
        desc: "Podziel 6 kafli Budynków na 2 stosy zgodnie z rewersami (brązowe i złote). Wylosuj po 1 z każdego stosu i umieść na dwóch obszarach Miasta z odpowiadającymi symbolami Budynku (złoty i brązowy). Pozostałe odłóż do pudełka.",
      },
      {
        title: "Plansza Rytuału",
        desc: "Umieść planszę Rytuału po lewej stronie planszy Głównej.",
      },
      {
        title: "Karty Czarów",
        desc: "Podziel karty Czarów wg żywiołów (10 Ziemi/zielone, 10 Powietrza/niebieskie, 10 Ognia/czerwone). Z każdej talii potasuj 2 karty Punktujące i umieść je odkryte na polach pasujących żywiołów na planszy Rytuału. Z pozostałych (Zwykłych) utwórz 3 zakryte talie poniżej i odkryj wierzchnią każdej. Powinno być 9 kart Czarów widocznych (po 3 z każdego żywiołu). Znaczniki Czarów połóż obok planszy Rytuału.",
      }
    );
  }

  // Dodatek: Omeny
  if (isFull && expansions.omens) {
    steps.push({
      title: "Talia Omenów (dodatek)",
      desc: `Odnajdź kartę Omenu „Sabat Czarownic" (z symbolem trykwetry w rogu) i umieść ją odkrytą w pobliżu planszy Głównej. Potasuj pozostałe karty Omenów, wybierz losowo 3 zakryte karty z talii, odwróć cały 3-kartowy stos (ujawniając tylko dolną kartę) i umieść go na karcie Sabat Czarownic. Pozostałe Omeny odłóż do pudełka. W Jesieni żaden Omen nie jest aktywny.`,
    });
  }

  return steps;
}

function getSetupPlayer(variant, players, expansions = {}) {
  const isFull = variant === "full";
  const isSolo = players === "solo";

  const steps = [
    {
      title: "Karty Akcji",
      desc: "Weź swoje 9 kart Akcji w wybranym kolorze.",
    },
    {
      title: "Plansza Gracza",
      desc: isFull
        ? "Weź planszę w swoim kolorze stroną Wariantu Pełnego ku górze (strona Z symbolem trykwetry)."
        : "Weź planszę w swoim kolorze stroną Wariantu Podstawowego ku górze (strona BEZ symbolu trykwetry).",
    },
    {
      title: "Lojalni Mieszkańcy",
      desc: "Weź 6 Lojalnych Mieszkańców w swoim kolorze i umieść ich w pobliżu planszy Gracza w Zapasach. 1 dodatkowego postaw w Tłumie na planszy Głównej.",
    },
    {
      title: "Znaczniki torów Chorych",
      desc: "Weź po 1 znaczniku w każdym kolorze i umieść na dolnych polach odpowiednich torów Chorych (prawa część planszy Gracza).",
    },
    {
      title: "Znacznik Podejrzeń",
      desc: 'Umieść na polu o wartości „2" na torze Podejrzeń (lewa część planszy Gracza).',
    },
    {
      title: "Księga Przepowiedni",
      desc: "Dobierz 1 kartę Księgi Przepowiedni (4 sekretne cele). Nie pokazuj jej innym!",
    },
  ];

  // Kafle Wiedźm — w pełnym wariancie draft, w podstawowym losowo 2
  if (isFull && !isSolo) {
    steps.push({
      title: "Kafle Wiedźm — DRAFT",
      desc: "Każdy dobiera 4 kafle. I. Wybierz 1 do zatrzymania. II. Pozostałe 3 przekaż graczowi po PRAWEJ. III. Z 3 otrzymanych wybierz 1 i dołącz do swojego; pozostałe 2 przekaż dalej w prawo. IV. Wybierz kolejny 1 do zatrzymania, ostatni kafel odłóż do pudełka. V. Z 3 zatrzymanych umieść 2 w Zgromadzeniu. VI. Potasujcie pozostałe razem i umieśćcie zakryte na wierzchu stosu kafli Wiedźm.",
    });
  } else if (isFull && isSolo) {
    steps.push({
      title: "Kafle Wiedźm (Solo)",
      desc: "Dobierz 4 kafle Wiedźm. (I) Wybierz 1 dla siebie → Zgromadzenie. (II) Losowo wybierz 1 dla Czarnej Wdowy → jej Zgromadzenie. (III) Z 2 pozostałych: 1 dla siebie → Zgromadzenie. (IV) Ostatni kafel → Zgromadzenie Czarnej Wdowy.",
    });
  } else {
    steps.push({
      title: "Kafle Wiedźm",
      desc: "Dobierz 2 kafle Wiedźm i umieść je na dowolnych dwóch polach Zgromadzenia (środek planszy Gracza).",
    });
  }

  steps.push({
    title: "Arkusz Pomocy",
    desc: "Weź Arkusz Pomocy Gracza. Przy planszy Gracza strona z recepturami Eliksirów.",
  });

  steps.push({
    title: "Karty Prologu",
    desc: "Dobierz 2 karty Prologu. Ułóż je tak, by jedna zakrywała część drugiej — bonus górny dostajesz 3×, środkowy 2×, dolny 1×. Składniki, Eliksiry i Kryształy umieść w Zapasach. Jeśli karta pokazuje Lojalnego Mieszkańca, jeden z nich trafia do Tłumu.",
  });

  steps.push({
    title: "Pierwszy Gracz",
    desc: "Gracz, który ostatnio przygotowywał koktajl, bierze znacznik Pierwszego Gracza. Od ostatniego gracza, przeciwnie do ruchu wskazówek zegara, każdy kładzie pion Lidera na dowolnym wolnym polu z brązowym lub złotym symbolem na rogu sześciokątnego obszaru.",
  });

  // Pełny wariant: dodatkowe kroki na końcu
  if (isFull && !isSolo) {
    steps.push(
      {
        title: "Zwróć karty Prologu",
        desc: "Każdy gracz zwraca swoje 2 karty Prologu do talii Prologu. Potasujcie talię.",
      },
      {
        title: "Draft Czarów Zwykłych",
        desc: "Rozpoczynając od ostatniego gracza, przeciwnie do wskazówek zegara, każdy wybiera 1 widoczną kartę Czaru Zwykłego (natychmiast odkryj nową w jej miejscu) i umieszcza odkrytą obok swojej planszy Gracza.",
      },
      {
        title: "Znacznik Rytuału",
        desc: "Rozpoczynając od ostatniego gracza, przeciwnie do wskazówek zegara, każdy umieszcza swój znacznik Rytuału na dowolnym polu początkowym toru Rytuału. Kilka znaczników może leżeć na tym samym polu.",
      }
    );
  }

  // Dodatek: Zmiennokształtność
  if (isFull && expansions.shapeshifting) {
    steps.push({
      title: "Zmiennokształtność (dodatek)",
      desc: "Dodaj kartę Akcji Zmiany Kształtu do swojej ręki, a kartę Akcji Śpiewu odłóż do pudełka. Weź 2 piony Zwierzęcego Lidera w swoim kolorze do Zapasów. Weź 2 kafle Zwierząt w swoim kolorze do Zapasów (Zielony: Wąż i Ropucha; Pomarańczowy: Lis i Wiewiórka; Fioletowy: Kot i Sowa; Szary: Koza i Zając).",
    });
    if (isSolo) {
      steps.push({
        title: "Zmiennokształtność — Czarna Wdowa",
        desc: "Czarna Wdowa NIE wymienia swojej karty Akcji Śpiewu na Zmianę Kształtu. Jej Śpiew dopasowuje się z twoją Zmianą Kształtu. Nie zmienia też postaci swojej ani Pająków. Aby wygrać, musisz sprostać 7 z 8 Zmartwień (zamiast 5 z 8).",
      });
    }
  }

  return steps;
}

const MOON_STEPS = [
  {
    id: "A",
    name: "Wybór Akcji",
    Icon: BookOpen,
    color: "text-purple-300",
    summary: "Wszyscy równocześnie wybierają i odkrywają kartę Akcji.",
    details: [
      "Każdy gracz jednocześnie i w tajemnicy wybiera 1 kartę Akcji ze swojej ręki.",
      "Kładziecie je zakryte przed sobą. Możecie rozmawiać — ale nie musicie mówić prawdy.",
      "Gdy wszyscy wybrali, jednocześnie odkrywacie karty i kładziecie je NA LEWO od planszy Gracza (to aktywna Akcja).",
      "Karta zostaje tam do końca tej Fazy Księżyca.",
    ],
  },
  {
    id: "B",
    name: "Rozpatrzenie Akcji",
    Icon: Sparkles,
    color: "text-amber-300",
    summary: "W kolejności tury każdy rozpatruje swoją Akcję.",
    details: [
      "1. SZYBKI RUCH — opcjonalnie porusz Lidera o 1 pole (zasady jak Akcja Ruchu).",
      "2. AKCJA KARTY — rozpatrz jej efekt (patrz zakładka „Akcje”):",
      "   • Jeśli jesteś jedynym z tą Akcją → tylko Główna Umiejętność.",
      "   • Jeśli pokrywa się z innym graczem → DOPASOWANIE: rozpatrz też Bonus za Dopasowanie.",
      "   • Jeśli pasuje do znacznika Akcji Septimy → Dopasowanie z Septimą (też dostajesz bonus).",
      "3. PODEJRZENIE — jeśli się dopasowałeś z graczem, +1 Podejrzenie. Dopasowanie z Septimą → +2 Podejrzenie (w grze 2‑osobowej sprawdź nakładkę).",
      "   Jeśli znacznik Podejrzeń był na szczycie toru i właśnie rośnie → mieszkańcy wychodzą ci naprzeciw — patrz instrukcja str. 12.",
    ],
  },
  {
    id: "C",
    name: "Rzut Łowcy",
    Icon: Target,
    color: "text-red-400",
    summary: "Jeśli zwiększałeś Podejrzenie — sprawdź czy Łowca cię goni.",
    details: [
      "W kolejności tury każdy gracz, który zwiększył Podejrzenie w tej Fazie, sprawdza swoją Strefę.",
      "Strefa = 6 obszarów w tym samym kolorze (3 złote + 3 brązowe). Chata o numerze 1–6 dołącza do pasującej Strefy.",
      "Jeśli w Chacie w twojej Strefie jest AKTYWNY Łowca — rzucasz kością Łowcy.",
      "Suma rzutu + aktualne Podejrzenie = liczba pól, o ile Łowca zbliży się do twojego Lidera (najkrótszą drogą).",
      "Jeśli Łowca dotrze do Lidera: wybierz 1 Wiedźmę ze Zgromadzenia i daj ją do Drugiej Komnaty Procesowej (jeśli masz tylko 1 Wiedźmę — zamiast tego odrzuć 5 punktów Wiedzy). Potem −1 Podejrzenie i porusz Lidera o dowolną liczbę pól.",
      "Na końcu Łowca wraca do Chaty, skąd wyruszył (aktywny lub nieaktywny — zależnie czy dotarł).",
      "Możesz odrzucić Zaklęcie Pomyślności, by przerzucić kość.",
    ],
  },
  {
    id: "D",
    name: "Przemieszczenie Łowcy",
    Icon: Footprints,
    color: "text-orange-300",
    summary: "Jeśli zwiększałeś Podejrzenie, a Chata była pusta — ściągnij Łowcę.",
    details: [
      "W kolejności tury sprawdźcie: czy gracz zwiększył Podejrzenie, ale NIE rzucał kością, bo jego Chata była pusta?",
      "Jeśli tak — znajdź pierwszą Strefę z Aktywnym Łowcą, idąc PRZECIWNIE do ruchu wskazówek zegara.",
      "Przesuń tego Łowcę do Chaty w swojej Strefie i połóż go (nieaktywnego) — nie można go już teraz przemieścić ponownie.",
    ],
  },
  {
    id: "E",
    name: "Koniec Fazy Księżyca",
    Icon: Moon,
    color: "text-indigo-300",
    summary: "Sprzątanie — przygotowanie kolejnej Fazy.",
    details: [
      "Odrzuć PRAWY znacznik Akcji Septimy. Lewy przesuń w prawo, dobierz nowy z zakrytego stosu i odkryj na lewym polu.",
      "Każdy gracz odrzuca odkrytą kartę aktywnej Akcji na prawo od planszy Gracza (stos jawnych odrzuconych).",
      "Postaw wszystkich Nieaktywnych Łowców z powrotem do pozycji aktywnej.",
      "Uleczeni Chorzy (z Eliksirem na odrzuconym stosie) → zwróć Eliksiry na ich stosy na planszy Eliksirów.",
      "Przesuń znacznik Fazy Księżyca. Po 5. Fazie — zamiast tego przesuń go na symbol Procesu i przejdź do PROCESU.",
    ],
  },
];

function getProcessSteps(variant, players) {
  const slots = getProcessSlots(players);
  const isFull = variant === "full";
  return [
    "Umieść Wściekłych Mieszkańców w Tłumie: po 1 za każdą linię Wściekłego Mieszkańca poniżej znacznika Podejrzeń u każdego gracza. Dodatkowo — 1 Wściekły za każdego z odrzuconych żetonów Chorych. Potem odrzuć te żetony.",
    "Wrzuć wszystkich Mieszkańców z Tłumu do woreczka Procesu.",
    `Dobieraj po 1 Mieszkańcu i wypełniaj wolne pola od lewej do prawej w Pierwszej Komnacie Procesowej (w grze na ${players === "solo" ? "Solo" : players + " osób"} — ${slots} pól).`,
    "Oblicz wynik: jeśli więcej Lojalnych niż Wściekłych → Obrona ODNIOSŁA SUKCES. Wiedźma uniewinniona.\n• Zwycięzca = gracz z największą liczbą Lojalnych w Komnacie (remis → gracz po lewej).\n• Zwycięzca: 3 pkt Wiedzy, może dodać uratowaną Wiedźmę do Zgromadzenia (lub odrzucić nowo pozyskaną LUB kafel z Zgromadzenia).\n• W Jesieni/Zimie/Wiośnie: Zwycięzca odzyskuje 2 Lojalnych Mieszkańców do zasobów (z Komnaty lub worka).\n\nJeśli Lojalnych jest mniej lub tyle samo co Wściekłych → Obrona PONOSI PORAŻKĘ. Wiedźma wygnana (kafel do pudełka). Żaden gracz nie zostaje Zwycięzcą.",
    "Jeśli w Drugiej Komnacie Procesowej jest ≥1 Wiedźma — przeprowadź DRUGI Proces: kroki 2–5 powtórnie. Rzadko (pusty woreczek) — pozostałe pola Komnaty zostaw puste.\n\nUWAGA: max 2 Procesy na Porę Roku.",
    "Brak Procesów? Każdy gracz może skorzystać z GŁOSU TŁUMU:\n• 3 Loj. w Tłumie = 3 Głosy\n• 4 = 4 Głosy, 5 = 5, 6 = 6\n• Masz ≤2 Loj. w Tłumie — nie możesz korzystać.\n• Niezależnie od liczby Głosów odzyskujesz łącznie 1 Lojalnego do zasobów.\n\nW LECIE (4. Pora Roku) zamiast Głosów Tłumu → przejdź bezpośrednio do KOŃCA GRY.",
  ];
}

function getEndSeasonSteps(variant) {
  const base = [
    "Potasuj odrzucone żetony Chorych (jeśli są) i umieść je zakryte NA SPODZIE stosu Chorych (jeśli stos pusty — utwórz nowy).",
    "Przesuń znacznik Pory Roku. Gdy przesuwasz na Zimę lub Lato — umieść Łowcę z tego pola na pustej Chacie o najniższym wolnym numerze.",
    "Przesuń znacznik Fazy Księżyca na pole początkowe.",
    "Każdy gracz bierze wszystkie odrzucone karty Akcji z powrotem na rękę.",
    "Pierwszy Gracz przekazuje znacznik kolejnemu graczowi zgodnie z ruchem wskazówek zegara.",
  ];
  if (variant === "full") {
    base.push(
      "Odrzućcie do pudełka 3 karty Czarów z dolnego rzędu planszy Rytuału. 3 odkryte karty Czarów ze środkowego rzędu przesuńcie do dolnego rzędu i odkryjcie nowe karty z wierzchu talii w środkowym rzędzie."
    );
  }
  return base;
}

function getPrepSeasonSteps(variant, players) {
  const sickCount = getSickCount(players);
  return [
    "Odkryj wierzchni kafel Wiedźmy ze stosu i umieść go odkryty w Pierwszej Komnacie Procesowej.",
    "Usuń wszystkich Wściekłych Mieszkańców z Tłumu i umieść po jednym na każdym Chorym aktualnie obecnym na planszy Głównej.",
    `Uzupełnijcie nowych Chorych na planszy: dobierz tyle zakrytych żetonów, by sumarycznie na planszy było ${sickCount} (dla ${players === "solo" ? "Solo" : players + " graczy"}).\nPierwszy dobrany → pole z pasującym kolorem flagi i najniższym numerem. Kolejne — zgodnie z ruchem wskazówek zegara, z pasującym kolorem i najniższym numerem.`,
    "Weźcie wszystkie znaczniki Akcji Septimy, potasuj i utwórz zakryty stos. Odkryj dwa wierzchnie i umieść po lewej i prawej na polach Akcji Septimy.",
  ];
}

// ACTIONS — 8 w Podstawowym, 9 w Pełnym (z Rytuałem)
const ACTIONS = [
  {
    name: "Zbieranie",
    Icon: Leaf,
    color: "emerald",
    main: "Zbierz wszystkie przylegające Składniki Księżycowe i Kryształy.",
    bonus: "Dodatkowo: zbierz 1 przylegający Składnik Nieksiężycowy.",
    note: "Składniki Księżycowe = te obok znacznika Fazy Księżyca. Jeśli zbierzesz wszystkie przylegające Księżycowe, a sam Księżycowy jest nadrukowany na sąsiednim obszarze — dostajesz 1 Składnik TEGO rodzaju z puli.",
  },
  {
    name: "Ruch",
    Icon: Footprints,
    color: "sky",
    main: "Porusz Lidera o maks. 3 pola i zbierz 1 przylegający Składnik.",
    bonus: "Zamiast tego: porusz się na DOWOLNE pole i zyskaj 1 Kryształ.",
    note: "Ruch przez pole innego Lidera OK, ale nie możesz tam zakończyć tury. Podczas ruchu możesz zbierać Składniki z pól przylegających do pól po drodze.",
  },
  {
    name: "Warzenie",
    Icon: FlaskConical,
    color: "violet",
    main: "Uwarz do 3 Eliksirów (każdy zgodnie z recepturą na planszy Eliksirów lub Arkuszu Pomocy).",
    bonus: "Podczas warzenia JEDNEGO Eliksiru możesz wydać o 1 Składnik mniej.",
    note: "Eliksiry Lecznicze — tylko do leczenia. Eliksiry Użytkowe dają 3 pkt Wiedzy NATYCHMIAST po uwarzeniu, lub można je użyć dla efektu (Eliksir Uspokajający, Maść Latania, Eliksir Miłosny).",
  },
  {
    name: "Leczenie",
    Icon: Heart,
    color: "rose",
    main: "Ulecz do 2 przylegających Chorych (wydając Eliksir Leczniczy odpowiedniego typu).",
    bonus: "Dodatkowo: zyskaj 1 Zaklęcie Pomyślności.",
    note: "Umieść Eliksir na Chorym. Jeśli Chory miał Wściekłego Mieszkańca — wraca do puli. Kilku graczy może leczyć tego samego Chorego w tej Fazie, ale nie ten sam gracz dwa razy. Awans na torze Chorych!",
  },
  {
    name: "Śpiew",
    Icon: Music,
    color: "amber",
    main: "Zmniejsz swoje Podejrzenie o 2.",
    bonus: "Dodatkowo: zmniejsz o jeszcze 1 (łącznie 3).",
    note: "WAŻNE: Dopasowanie Śpiewu NIE zwiększa Podejrzenia — zamiast tego zmniejsza je o dodatkowe pole. Nie można zejść poniżej −1.",
  },
  {
    name: "Rekrutacja",
    Icon: UserPlus,
    color: "teal",
    main: "Wyślij 1 Lojalnego Mieszkańca do Tłumu (z twoich zasobów).",
    bonus: "Dodatkowo: skorzystaj z 1 Głosu Tłumu (−1 Podejrz. / ruch 4 / Składnik / Składnik→Eliksir).",
    note: "Możesz wysyłać tylko swoich Lojalnych — nigdy cudzych.",
  },
  {
    name: "Poparcie",
    Icon: Scale,
    color: "fuchsia",
    main: "Wyślij 1 Lojalnego z Tłumu do Komnaty Procesowej ORAZ zyskaj 2 pkt Wiedzy.",
    bonus: "Dodatkowo: wyślij 1 Lojalnego ze swoich ZASOBÓW bezpośrednio do Komnaty.",
    note: "Lojalny trafia na pierwsze wolne pole Pierwszej lub Drugiej Komnaty (ty wybierasz). Jeśli nie masz kogo wysłać — wciąż dostajesz 2 pkt Wiedzy. Bonus rozpatruje się NAJPIERW, jeśli chcesz.",
  },
  {
    name: "Wspomnienie",
    Icon: Hourglass,
    color: "slate",
    main: "Wykonaj Główną Umiejętność dowolnej karty Akcji ze swojego stosu odrzuconych.",
    bonus: "Dodatkowo: wykonaj także Bonus za Dopasowanie tej karty.",
    note: "Wspomnienie pozwala skopiować Akcję zagraną już w tej Porze Roku. Dopasowanie możliwe tylko do innego Wspomnienia innego gracza. Podczas kopiowania NIE używasz Umiejętności Wiedźm ani Budynków.",
  },
  {
    name: "Rytuał",
    Icon: Droplets,
    color: "indigo",
    fullOnly: true,
    main: "Awansuj o 1 pole na torze Rytuału oraz porusz się o 1 pole w bok.",
    bonus: "Dodatkowo: przygotuj 1 Zaklęcie ALBO zyskaj 1 Składnik.",
    note: "Awans = tor Rytuału, gdzie poznajesz Czary 3 żywiołów (Ziemia, Powietrze, Ogień). Wchodząc na wstęgę możesz musieć wydać Składnik lub Kryształ (Ofiara Duchom), ale zyskujesz Czar albo punkty Wiedzy. Na ostatniej wstędze + Dopasowanie dowolną Akcją = 4 pkt Wiedzy zamiast awansu.",
  },
];

const WITCHES = [
  { name: "ALBERT", trigger: "Po rzucie Kością Łowcy", ability: "Wydaj 2 dowolne Składniki, aby ustawić Łowcę jako Nieaktywnego (po sprawdzeniu wyniku rzutu). Łowca pozostaje Nieaktywny do końca Fazy Księżyca." },
  { name: "ALICE", trigger: "Akcja Warzenia", ritualDependent: true, ability: "Jeśli uwarzysz 3 Eliksiry Użytkowe w 1 turze, możesz awansować na torze Rytuału." },
  { name: "AYLANA", trigger: "Akcja Wspomnienia", ability: "Możesz potraktować swoją Akcję jako Dopasowaną z innym graczem. Za Dopasowanie +1 Podejrzenie." },
  { name: "BERTA", trigger: "Akcja Leczenia", ritualDependent: true, ability: "Jeśli uleczysz 2 lub więcej Chorych różnych rodzajów w tej rundzie, możesz awansować na torze Rytuału." },
  { name: "BRYN", trigger: "Koniec Procesów i wyboru Głosów Tłumu", ability: "Wybierz jedno: Przywołaj tylko 1 Lojalnego po wygraniu Procesu, ALBO NIE przywołuj po korzystaniu z Głosów Tłumu. Jeśli Bryn brała udział w Procesie i zostałeś zwycięzcą — użyj od razu po zabraniu kafla." },
  { name: "DRAGOMIR", trigger: "Koniec Pierwszego Procesu", ability: "Jeśli masz Lojalnego w Pierwszej Komnacie i Proces zakończył się sukcesem, obniż Podejrzenie o 2. Jeśli Dragomir brał udział w wygranym Procesie — użyj natychmiast po zabraniu go." },
  { name: "EDITH", trigger: "Akcja Leczenia", ability: "Po uleczeniu Chorego możesz awansować na torze Chorych o dodatkowe 1." },
  { name: "EUSTACE", trigger: "Akcja Rekrutacji", ability: "Jeśli Lider jest na polu przylegającym do Szpitala, wyślij 1 dodatkowego Lojalnego do Tłumu." },
  { name: "HAZEL", trigger: "Akcja Leczenia", ability: "1 Chory, którego leczysz, może znajdować się do 2 pól od twojego Lidera." },
  { name: "JOHANNA", trigger: "Koniec Procesów", ability: "Po zakończeniu Procesów możesz wybrać ten sam Głos Tłumu kilka razy. Jeśli Johanna brała udział w wygranym Procesie — użyj natychmiast po zabraniu." },
  { name: "KATHERINA", trigger: "Akcja Zbierania", ability: "Traktuj jeden dodatkowy Składnik jako Księżycowy." },
  { name: "LUKE", trigger: "Akcja Warzenia", ability: "Do 2× możesz zwiększyć Podejrzenie o 1, aby wydać w sumie o 1 Składnik mniej podczas warzenia. Z tą umiejętnością możesz zmniejszyć koszt 1 Eliksiru o 2 Składniki." },
  { name: "MARTHA", trigger: "Dowolna Niedopasowana Akcja", ability: "Potraktuj Akcję jak Dopasowaną i zwiększ Podejrzenie o 2. Jeśli już się dopasowałeś — nie używaj do zwiększania o 2, zamiast standardowego 1." },
  { name: "MATHILDA", trigger: "Dowolna Dopasowana Akcja", ability: "Zwiększ Podejrzenie o dodatkowe 2, aby ustawić 1 Łowcę jako Nieaktywnego. Łowca nieaktywny do końca Fazy Księżyca." },
  { name: "NICHOLAS", trigger: "Akcja Zbierania", ability: "Uwarz 1 Eliksir. NIE możesz użyć umiejętności Alice i Luka ani Budynku Latającego Słonia razem, bo to nie jest Akcja Warzenia." },
  { name: "NINA", trigger: "Akcja Śpiewu", ritualDependent: true, ability: "Możesz wydać 1 dowolny Składnik, aby przygotować 1 Czar." },
  { name: "OTTO", trigger: "Po rzucie Kością Łowcy", ability: "Jeśli Lider na polu przylegającym do obszaru z nadrukowaną Czaszką, odejmij 2 od wyników rzutów Kością Łowcy." },
  { name: "RANDELL", trigger: "Wchodzenie na wstęgę toru Rytuału", ritualDependent: true, ability: "Zyskaj Składnik za każdym razem, gdy awansujesz na wstęgę toru Rytuału." },
  { name: "REMUS", trigger: "Akcja Rytuału", ritualDependent: true, ability: "Wydaj 1 Kryształ, aby awansować o 1 pole dalej na torze Rytuału." },
  { name: "SEN", trigger: "Akcja Zbierania", ability: "Do 2× możesz wydać 1 Składnik, aby zyskać 1 Kryształ." },
  { name: "SERENA", trigger: "Szybki Ruch", ability: "Jeśli nie udało ci się Dopasować, możesz poruszyć się o 1 dodatkowe pole podczas Szybkiego Ruchu." },
  { name: "SOPHIE", trigger: "Akcja Rekrutacji", ability: "Możesz zwiększyć Podejrzenie o 1, aby wysłać 1 dodatkowego Lojalnego do Tłumu." },
  { name: "TOMMY", trigger: "Akcja Wspomnienia", ritualDependent: true, ability: "Jeśli twoje Podejrzenie wynosi mniej niż 4, możesz awansować na torze Rytuału." },
  { name: "WILMOT", trigger: "Akcja Zbierania", ability: "Za każdego zebranego Grzyba w tej turze, obniż Podejrzenie o 1." },
];

const CROWD_VOICES = [
  { cost: "1 Lojalny", effect: "Zmniejsz Podejrzenie o 1" },
  { cost: "1 Lojalny", effect: "Porusz Lidera do 4 pól" },
  { cost: "1 Lojalny", effect: "Zyskaj 1 dowolny Składnik" },
  { cost: "1 Lojalny + 1 Składnik", effect: "Zyskaj 1 Eliksir (dowolnego rodzaju)" },
];

const ELIXIRS = [
  { name: "Środek na Ślepotę", type: "Leczniczy", icon: "slepota", desc: "Leczy Niewidomych Chorych." },
  { name: "Środek na Paraliż", type: "Leczniczy", icon: "paraliz", desc: "Leczy Sparaliżowanych Chorych." },
  { name: "Środek na Infekcję", type: "Leczniczy", icon: "infekcja", desc: "Leczy Zainfekowanych Chorych." },
  { name: "Eliksir Uspokajający", type: "Użytkowy", icon: "uspokajajacy", desc: "−2 Podejrzenie LUB porusz Łowcę do dowolnej pustej Chaty i oznacz go jako Nieaktywnego." },
  { name: "Maść Latania", type: "Użytkowy", icon: "latania", desc: "Porusz się o dowolną liczbę pól." },
  { name: "Eliksir Miłosny", type: "Użytkowy", icon: "milosny", desc: "Wyślij 1 Lojalnego do Tłumu (jak Rekrutacja), a potem wyślij 1 z Tłumu na pierwsze wolne miejsce dowolnej Komnaty." },
  { name: "Rytualny Olej", type: "Użytkowy (Pełny)", icon: "olej", desc: "Potraktuj swoją Akcję jako Dopasowaną z innym graczem (+1 Podejrzenie)." },
];

// === ROZSZERZENIE: ZMIENNOKSZTAŁTNOŚĆ ===

const SHAPESHIFT_ACTION = {
  name: "Zmiana Kształtu",
  Icon: Music, // ta sama ikona co Śpiew
  color: "amber",
  expansionOnly: true,
  main: "Zmień swojego Lidera w Zwierzę i weź wszystkie odrzucone karty Akcji na rękę.",
  bonus: "Dodatkowo: zmniejsz swoje Podejrzenie o 1.",
  note: "Zastępuje Akcję Śpiewu, gdy grasz z modułem Zmiennokształtności. Ma tę samą ikonę co Śpiew — wszystkie efekty odnoszące się do ikony Śpiewu działają także przy Zmianie Kształtu. Przy Dopasowaniu nie zwiększasz Podejrzenia.",
};

const ANIMALS = [
  {
    type: "waz", name: "Wąż", color: "green", playerColor: "Zielony",
    actions: ["Wspomnienie", "Leczenie", "Ruch", "Rekrutacja"],
    triggerAction: "Wspomnienie",
    ability: "Możesz skorzystać z 2 różnych Głosów Tłumu zamiast rozpatrzenia Głównej Umiejętności Wspomnienia. Przy Dopasowaniu — dodatkowy 3. Głos Tłumu zamiast Bonusu za Dopasowanie. Umiejętności Aylany i Tommy'ego działają (bo nadal zagrywasz Akcję Wspomnienia).",
  },
  {
    type: "ropucha", name: "Ropucha", color: "green", playerColor: "Zielony",
    actions: ["Warzenie", "Rytuał", "Ruch", "Wspomnienie"],
    triggerAction: "Warzenie",
    ability: "Gdy warzysz i znajdujesz się na polu przylegającym do obszaru z rzeką, nie musisz wydawać Grzybów.",
  },
  {
    type: "lis", name: "Lis", color: "orange", playerColor: "Pomarańczowy",
    actions: ["Ruch", "Poparcie", "Leczenie", "Wspomnienie"],
    triggerAction: "Ruch",
    ability: "Porusz się o dowolną liczbę pól, by zakończyć ruch na polu przylegającym do obszaru z nadrukowanym Korzeniem. Jeśli to zrobisz, zyskaj 1 Czaszkę.",
  },
  {
    type: "wiewiorka", name: "Wiewiórka", color: "orange", playerColor: "Pomarańczowy",
    actions: ["Zbieranie", "Rekrutacja", "Ruch", "Wspomnienie"],
    triggerAction: "Zbieranie",
    ability: "Zyskaj 1 dodatkowy Składnik Księżycowy za każdy rodzaj zebrany w tej turze (maksymalnie 2).",
  },
  {
    type: "kot", name: "Kot", color: "purple", playerColor: "Fioletowy",
    actions: ["Rekrutacja", "Warzenie", "Ruch", "Wspomnienie"],
    triggerAction: "Rekrutacja",
    ability: "Wyślij 1 dodatkowego Lojalnego Mieszkańca do Tłumu, jeśli jesteś na polu sąsiadującym z co najmniej 1 obszarem Miasta.",
  },
  {
    type: "sowa", name: "Sowa", color: "purple", playerColor: "Fioletowy",
    actions: ["Poparcie", "Rytuał", "Ruch", "Wspomnienie"],
    triggerAction: "Poparcie",
    ability: "Wyślij 1 dodatkowego Lojalnego Mieszkańca z Tłumu do dowolnej Komnaty Procesowej (tej samej lub innej).",
  },
  {
    type: "koza", name: "Koza", color: "grey", playerColor: "Szary",
    actions: ["Rytuał", "Warzenie", "Ruch", "Wspomnienie"],
    triggerAction: "Rytuał",
    ability: "Wydaj 1 Zioło, aby przygotować 1 Czar.",
  },
  {
    type: "zajac", name: "Zając", color: "grey", playerColor: "Szary",
    actions: ["Leczenie", "Zbieranie", "Ruch", "Wspomnienie"],
    triggerAction: "Leczenie",
    ability: "Zyskaj 1 Korzeń za każdego uleczonego Chorego — również z Szpitala i tych uleczonych Czarem.",
  },
];

// === ROZSZERZENIE: OMENY ===
// Każdy omen ma stronę pozytywną (jasna) i negatywną (ciemna)
// Parowane tematycznie — opisy z instrukcji

const OMENS = [
  {
    id: "snieg",
    positiveName: "Słoneczny Sezon",
    positiveEffect: "Podczas Szybkiego Ruchu i Akcji Ruchu możesz poruszyć się o 1 dodatkowe pole.",
    negativeName: "Burze Śnieżne",
    negativeEffect: "Podczas Szybkiego Ruchu i Akcji Ruchu poruszasz się o 1 pole mniej.",
  },
  {
    id: "susza",
    positiveName: "Kwitnące Pola",
    positiveEffect: "Podczas Akcji Zbierania możesz zyskać 1 dodatkowy Składnik, w jednym z już zebranych rodzajów.",
    negativeName: "Wielka Susza",
    negativeEffect: "Nie możesz zebrać więcej niż 1 Składnika każdego rodzaju podczas Akcji Zbierania.",
  },
  {
    id: "kociol",
    positiveName: "Złoty Kocioł",
    positiveEffect: "Podczas swojej Akcji Warzenia możesz otrzymać 1 dodatkowy Eliksir Użytkowy za darmo (nie zdobywasz za niego dodatkowej Wiedzy).",
    negativeName: "Magia Parowania",
    negativeEffect: "Nie możesz używać Eliksirów Użytkowych.",
  },
  {
    id: "wspomnienia",
    positiveName: "Głos Starożytnych",
    positiveEffect: "Jeśli Dopasujesz Wspomnienie, możesz także awansować na torze Rytuału w trakcie kroku rozpatrywania Akcji.",
    negativeName: "Zniszczone Wspomnienia",
    negativeEffect: "Nie możesz zagrywać Akcji Wspomnienia.",
  },
  {
    id: "rytual",
    positiveName: "Nadprzyrodzone Wskazówki",
    positiveEffect: "Gdy zyskujesz lub przygotowujesz Czar w wyniku awansu na torze Rytuału, możesz także zmniejszyć swoje Podejrzenie o 1.",
    negativeName: "Zapomniany Język",
    negativeEffect: "Gdy miałbyś zyskać lub przygotować Czar w wyniku awansu na torze Rytuału, musisz także zwiększyć swoje Podejrzenie o 1, aby to zrobić.",
  },
  {
    id: "komety",
    positiveName: "Wzmacniająca Konstelacja",
    positiveEffect: "Raz w kroku Rozpatrywania Akcji możesz przygotować 1 dodatkowy Czar.",
    negativeName: "Mroczna Kometa",
    negativeEffect: "Przygotowanie Czaru kosztuje 1 dodatkowy Kryształ.",
  },
  {
    id: "wdrapywacze",
    positiveName: "Wyrozumiały Przywódca",
    positiveEffect: "Odejmij 1 od każdego Rzutu Łowcy.",
    negativeName: "Nieobliczalny Przywódca",
    negativeEffect: "Dodaj 1 do każdego Rzutu Łowcy.",
  },
  {
    id: "pustelnik",
    positiveName: "Przyjazny Pustelnik",
    positiveEffect: "Koszt Ofiarowania Duchom (wejścia na wstęgę toru Rytuału) jest zmniejszony o 1 Składnik.",
    negativeName: "Mściwy Pustelnik",
    negativeEffect: "Koszt Ofiarowania Duchom (wejścia na wstęgę toru Rytuału) jest zwiększony o 1 Składnik.",
  },
  {
    id: "bractwo",
    positiveName: "Festiwal Bractwa",
    positiveEffect: "Możesz korzystać z Umiejętności wykopalisk Kryształów i Świątyń z sąsiedniego obszaru.",
    negativeName: "Nakaz Rewizji",
    negativeEffect: "Nie wpływa na Głosy Tłumu w Fazach Księżyca, ale po Procesach — jeśli standardowo miałbyś 0 lub 1 Głos Tłumu, nie możesz skorzystać z żadnego.",
  },
  {
    id: "sojusznicy",
    positiveName: "Fala Wsparcia",
    positiveEffect: "Po Procesach możesz skorzystać z maksymalnie 4 Głosów Tłumu.",
    negativeName: "Podejrzani Sojusznicy",
    negativeEffect: "Jeśli zwiększysz Podejrzenie, uruchomi to Rzut Łowcy i Przemieszczenie Łowcy w dalszej części twojej tury — pamiętaj o tym.",
  },
  {
    id: "epidemia",
    positiveName: "Era Uzdrawiania",
    positiveEffect: "Możesz leczyć Chorego dowolnym Środkiem Leczącym (również niestandardowym). Awansujesz tylko na torze Chorych odpowiadającym żetonowi Chorego.",
    negativeName: "Era Epidemii",
    negativeEffect: "Wybierz Wiedźmę ze swojego Zgromadzenia (zakryj jej kafel) — jej Umiejętność nieaktywna. Podczas wygnania odłóż jej kafel do pudełka.",
  },
  {
    id: "alchemia",
    positiveName: "Dar Alchemika",
    positiveEffect: "Możesz uwarzyć Eliksir Miłosny z 3 dowolnych Składników, a pozostałe Eliksiry z 2 dowolnych Składników.",
    negativeName: "Paranoja",
    negativeEffect: "Zmniejszenie Podejrzenia natychmiast po zwiększeniu go nie anuluje efektu — musisz odrzucić 2 punkty Wiedzy.",
  },
  {
    id: "nalot",
    positiveName: "Sabat Czarownic",
    positiveEffect: "Zwycięzca każdego Procesu w tej Porze Roku zdobywa +1 punkt Wiedzy za każdego swojego Lojalnego Mieszkańca, który w nim uczestniczył.",
    negativeName: "Skoordynowany Nalot",
    negativeEffect: "Możesz sprawdzić 1 cel mniej w swojej Księdze Przepowiedni.",
  },
];

// Sabat Czarownic to osobny, specjalny omen — aktywuje się przy punktowaniu końcowym.
// Lista wyżej zawiera 13 par, z instrukcji (18 kart – w tym Sabat jest 9. omenem pozytywnym).
// W praktyce gra losuje 3 z puli zwykłych omenów, a Sabat leży na spodzie.

// Progi Podejrzeń dla negatywnego omenu (suma Podejrzeń wszystkich graczy)
function getOmenThreshold(players) {
  if (players === "solo") return 8;
  return { 2: 8, 3: 12, 4: 16 }[players] || 12;
}

const INGREDIENTS_GLOSSARY = [
  { type: "jagoda", name: "Jagoda", desc: "granatowy pentagon z kiścią jagód" },
  { type: "czaszka", name: "Czaszka", desc: "kościsty pentagon z białą czaszką" },
  { type: "ziola", name: "Zioła", desc: "zielony pentagon z liściem" },
  { type: "grzyb", name: "Grzyb", desc: "fioletowy pentagon z grzybkiem" },
  { type: "korzen", name: "Korzeń", desc: "rdzawy pentagon z korzeniem" },
];

const SICK_GLOSSARY = [
  { type: "niewidomy", flag: "yellow", name: "Niewidomy", desc: "pentagon z oczkami — leczony Środkiem na Ślepotę" },
  { type: "sparalizowany", flag: "blue", name: "Sparaliżowany", desc: "pentagon z dłonią — leczony Środkiem na Paraliż" },
  { type: "zainfekowany", flag: "yellow", name: "Zainfekowany", desc: "pentagon z kośćmi — leczony Środkiem na Infekcję" },
];

const END_GAME_SCORING = [
  { icon: "🔮", label: "Wiedza zdobyta w grze", desc: "Podlicz wszystkie zdobyte punkty Wiedzy." },
  { icon: "📖", label: "Księga Przepowiedni", desc: "Sprawdź cele w swojej Księdze — punkty za spełnione (możesz wybrać kilka różnych zależnie od liczby Wiedźm w Zgromadzeniu)." },
  { icon: "🩺", label: "Tory Chorych", desc: "Najwyższa wartość na każdym z 3 torów + 6 pkt za KAŻDY poziom osiągnięty na wszystkich 3 torach jednocześnie." },
  { icon: "✨", label: "Niewykorzystane Zaklęcia Pomyślności", desc: "2 pkt Wiedzy za każde." },
  { icon: "🧪", label: "Pozostałe Eliksiry", desc: "1 pkt Wiedzy za każdy." },
  { icon: "🌿", label: "Pozostałe Składniki i Kryształy", desc: "1 pkt Wiedzy za każdy (dowolna kombinacja)." },
];

// ============ TERM LINKING COMPONENTS ============

const TermContext = createContext({ setActive: () => {} });

function TermLink({ termKey, children }) {
  const { setActive } = useContext(TermContext);
  return (
    <button
      onClick={(e) => {
        e.stopPropagation();
        setActive(termKey);
      }}
      className="inline text-amber-300/95 underline decoration-amber-500/40 decoration-dotted underline-offset-[3px] hover:decoration-amber-300 hover:text-amber-200 transition-colors"
      style={{ background: "transparent", border: 0, padding: 0, font: "inherit", cursor: "pointer" }}
    >
      {children}
    </button>
  );
}

function LinkedText({ children, className = "" }) {
  if (typeof children !== "string") {
    return <span className={className}>{children}</span>;
  }
  const parts = linkifyText(children);
  return (
    <span className={className}>
      {parts.map((p, i) =>
        typeof p === "string" ? (
          <Fragment key={i}>{p}</Fragment>
        ) : p && p.term && GLOSSARY[p.key] ? (
          <TermLink key={i} termKey={p.key}>
            {p.alias}
          </TermLink>
        ) : (
          <Fragment key={i}>{p && p.alias ? p.alias : ""}</Fragment>
        )
      )}
    </span>
  );
}

function ElementModal({ termKey, onClose }) {
  if (!termKey) return null;
  const entry = GLOSSARY[termKey];
  if (!entry) return null;

  // Related terms — inne klucze w glosariuszu, do których można skoczyć
  const RELATED = {
    skladnik: ["jagoda", "czaszka", "ziola", "grzyb", "korzen", "skladnikKsiezycowy", "krysztal"],
    jagoda: ["skladnik", "skladnikKsiezycowy"],
    czaszka: ["skladnik", "skladnikKsiezycowy"],
    ziola: ["skladnik", "skladnikKsiezycowy"],
    grzyb: ["skladnik", "skladnikKsiezycowy"],
    korzen: ["skladnik", "skladnikKsiezycowy"],
    skladnikKsiezycowy: ["skladnik", "fazaKsiezyca"],
    krysztal: ["skladnik", "wiedza"],
    eliksir: ["skladnik", "chory"],
    lowca: ["chata", "koscLowcy", "podejrzenie", "zaklecie"],
    chata: ["lowca"],
    proces: ["komnata", "worek", "tlum", "lojalny", "wsciekly", "wiedzma"],
    komnata: ["proces", "lojalny", "wsciekly"],
    worek: ["proces", "tlum"],
    tlum: ["lojalny", "wsciekly", "proces"],
    lojalny: ["tlum", "komnata", "proces"],
    wsciekly: ["tlum", "komnata", "podejrzenie"],
    wiedzma: ["zgromadzenie", "proces"],
    zgromadzenie: ["wiedzma"],
    podejrzenie: ["lowca", "koscLowcy", "dopasowanie"],
    dopasowanie: ["kartaAkcji", "podejrzenie"],
    kartaAkcji: ["dopasowanie"],
    fazaKsiezyca: ["poraRoku", "skladnikKsiezycowy"],
    poraRoku: ["fazaKsiezyca", "proces"],
    chory: ["eliksir", "niewidomy", "sparalizowany", "zainfekowany"],
    niewidomy: ["chory", "eliksir"],
    sparalizowany: ["chory", "eliksir"],
    zainfekowany: ["chory", "eliksir"],
    koscLowcy: ["lowca", "zaklecie"],
    zaklecie: ["koscLowcy", "wiedza"],
    wiedza: ["zaklecie"],
    lider: ["kartaAkcji"],
  };

  const related = (RELATED[termKey] || []).filter((k) => GLOSSARY[k]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4"
      style={{
        background: "rgba(5,3,17,0.85)",
        backdropFilter: "blur(4px)",
      }}
      onClick={onClose}
    >
      <div
        className="parchment rounded-t-2xl sm:rounded-2xl w-full sm:max-w-md max-h-[85vh] overflow-y-auto relative"
        style={{ background: "linear-gradient(180deg, #1e1840 0%, #120d2a 100%)" }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Uchwyt na mobile */}
        <div className="sm:hidden pt-3 pb-1 flex justify-center">
          <div className="w-10 h-1 bg-amber-500/30 rounded-full" />
        </div>

        <div className="px-6 pt-4 pb-6">
          <div className="flex justify-between items-start mb-1">
            <div className="text-[10px] display tracking-[0.3em] text-amber-200/50">
              ELEMENT GRY
            </div>
            <button
              onClick={onClose}
              className="text-amber-200/50 hover:text-amber-200 -mt-1 -mr-1 p-1"
              aria-label="Zamknij"
            >
              <X size={18} />
            </button>
          </div>
          <h3 className="display text-2xl text-amber-200 tracking-wider mb-5">
            {entry.label}
          </h3>

          <div className="flex items-center justify-center py-8 rounded-lg mb-5 border gold-border"
               style={{ background: "rgba(0,0,0,0.3)" }}>
            {entry.render()}
          </div>

          <p className="body-serif text-amber-50/90 leading-relaxed text-base">
            <LinkedText>{entry.desc}</LinkedText>
          </p>

          {related.length > 0 && (
            <div className="mt-5 pt-4 border-t gold-border">
              <div className="text-[10px] display tracking-[0.3em] text-amber-200/50 mb-2">
                POWIĄZANE
              </div>
              <div className="flex flex-wrap gap-2">
                {related.map((k) => (
                  <button
                    key={k}
                    onClick={() => {
                      // re-setActive przez context
                    }}
                    className="hidden"
                  />
                ))}
                {related.map((k) => (
                  <RelatedChip key={k} termKey={k} />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function RelatedChip({ termKey }) {
  const { setActive } = useContext(TermContext);
  const entry = GLOSSARY[termKey];
  if (!entry) return null;
  return (
    <button
      onClick={() => setActive(termKey)}
      className="text-xs px-3 py-1.5 rounded-full border gold-border text-amber-200/80 hover:bg-amber-500/10 transition-colors body-serif"
    >
      {entry.label}
    </button>
  );
}

// ============ COMPONENT ============

const STORAGE_KEY = "septima-state-v1";

export default function SeptimaAssistant() {
  const [loaded, setLoaded] = useState(false);
  const [tab, setTab] = useState("game"); // game | actions | witches | rules
  const [screen, setScreen] = useState("home"); // home | setup | playing
  const [variant, setVariant] = useState("basic"); // basic | full
  const [players, setPlayers] = useState(3); // 2 | 3 | 4 | solo
  const [expansions, setExpansions] = useState({ shapeshifting: false, omens: false });

  const [setupChecked, setSetupChecked] = useState({});
  const [season, setSeason] = useState(1);
  const [phase, setPhase] = useState(1);
  const [step, setStep] = useState("A"); // A-E | process | endSeason | prepSeason
  const [expandedWitch, setExpandedWitch] = useState(null);
  const [expandedAction, setExpandedAction] = useState(null);
  const [activeTerm, setActiveTerm] = useState(null);
  const [scoring, setScoring] = useState({}); // { p1: {wiedza, book, ...}, p2: {...} }
  const [showScoring, setShowScoring] = useState(false);
  const [activeOmens, setActiveOmens] = useState({}); // { 2: {id: 'snieg', side: 'positive'}, 3: {...}, 4: {...} }

  // Load state
  useEffect(() => {
    try {
      const raw = localStorage.getItem("septima-state");
      if (raw) {
        const s = JSON.parse(raw);
        if (s.screen) setScreen(s.screen);
        if (s.season) setSeason(s.season);
        if (s.phase) setPhase(s.phase);
        if (s.step) setStep(s.step);
        if (s.setupChecked) setSetupChecked(s.setupChecked);
        if (s.tab) setTab(s.tab);
        if (s.variant) setVariant(s.variant);
        if (s.players) setPlayers(s.players);
        if (s.expansions) setExpansions(s.expansions);
        if (s.scoring) setScoring(s.scoring);
        if (s.activeOmens) setActiveOmens(s.activeOmens);
      }
    } catch (e) {
      /* nothing saved yet */
    } finally {
      setLoaded(true);
    }
  }, []);

  // Persist
  useEffect(() => {
    if (!loaded) return;
    const payload = { screen, season, phase, step, setupChecked, tab, variant, players, expansions, scoring, activeOmens };
    try {
      localStorage.setItem("septima-state", JSON.stringify(payload));
    } catch (e) {
      /* storage full or blocked */
    }
  }, [loaded, screen, season, phase, step, setupChecked, tab, variant, players, expansions, scoring, activeOmens]);

  const reset = () => {
    setScreen("home");
    setSeason(1);
    setPhase(1);
    setStep("A");
    setSetupChecked({});
    setTab("game");
  };

  const nextStep = () => {
    const order = ["A", "B", "C", "D", "E"];
    const idx = order.indexOf(step);
    if (step === "prepSeason") {
      setStep("A");
      setPhase(1);
      return;
    }
    if (step === "endSeason") {
      if (season >= 4) return; // end of game
      setSeason((s) => s + 1);
      setStep("prepSeason");
      setPhase(1);
      return;
    }
    if (step === "process") {
      setStep("endSeason");
      return;
    }
    if (idx >= 0 && idx < 4) {
      setStep(order[idx + 1]);
      return;
    }
    if (step === "E") {
      if (phase < 5) {
        setPhase((p) => p + 1);
        setStep("A");
      } else {
        setStep("process");
      }
    }
  };

  const prevStep = () => {
    const order = ["A", "B", "C", "D", "E"];
    const idx = order.indexOf(step);
    if (idx > 0) {
      setStep(order[idx - 1]);
      return;
    }
    if (step === "A" && phase > 1) {
      setPhase((p) => p - 1);
      setStep("E");
      return;
    }
    if (step === "process") {
      setStep("E");
      setPhase(5);
      return;
    }
    if (step === "endSeason") {
      setStep("process");
      return;
    }
    if (step === "prepSeason" && season > 1) {
      setSeason((s) => s - 1);
      setStep("endSeason");
    }
  };

  if (!loaded) {
    return (
      <div className="min-h-screen bg-[#0d0a1f] flex items-center justify-center">
        <Moon className="animate-pulse text-amber-300" size={40} />
      </div>
    );
  }

  return (
    <TermContext.Provider value={{ setActive: setActiveTerm }}>
    <div
      className="min-h-screen text-amber-50"
      style={{
        fontFamily: "'Crimson Pro', 'Crimson Text', Georgia, serif",
        background:
          "radial-gradient(ellipse at top, #1a1535 0%, #0d0a1f 45%, #050311 100%)",
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@500;600;700&family=Crimson+Pro:ital,wght@0,400;0,500;0,600;1,400&display=swap');
        .display { font-family: 'Cinzel', Georgia, serif; letter-spacing: 0.05em; }
        .body-serif { font-family: 'Crimson Pro', Georgia, serif; }
        .parchment {
          background: linear-gradient(135deg, rgba(201,169,97,0.08), rgba(201,169,97,0.02));
          border: 1px solid rgba(201,169,97,0.25);
        }
        .gold-border { border-color: rgba(201,169,97,0.35); }
        .btn-gold {
          background: linear-gradient(135deg, #c9a961, #9a7b3e);
          color: #1a1030;
          font-family: 'Cinzel', serif;
          letter-spacing: 0.08em;
          border: 1px solid #e3c680;
          box-shadow: 0 2px 0 rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,240,200,0.4);
        }
        .btn-gold:active { transform: translateY(1px); box-shadow: 0 1px 0 rgba(0,0,0,0.3); }
        .btn-gold:disabled { opacity: 0.35; }
        .step-glow { box-shadow: 0 0 30px rgba(201,169,97,0.15), inset 0 1px 0 rgba(255,220,150,0.1); }
        .scroll-texture {
          background-image:
            radial-gradient(circle at 20% 80%, rgba(201,169,97,0.04) 0%, transparent 50%),
            radial-gradient(circle at 80% 20%, rgba(140,100,180,0.05) 0%, transparent 50%);
        }
        .stars::before {
          content: '';
          position: fixed;
          inset: 0;
          pointer-events: none;
          background-image:
            radial-gradient(1px 1px at 20% 30%, rgba(255,255,255,0.3), transparent),
            radial-gradient(1px 1px at 60% 70%, rgba(255,255,255,0.2), transparent),
            radial-gradient(1px 1px at 80% 15%, rgba(255,220,150,0.3), transparent),
            radial-gradient(1px 1px at 30% 85%, rgba(255,255,255,0.2), transparent),
            radial-gradient(1px 1px at 90% 50%, rgba(255,220,150,0.25), transparent);
          z-index: 0;
        }
      `}</style>

      <div className="stars" />

      {/* HEADER */}
      <header className="relative pt-6 pb-4 px-5 text-center border-b gold-border z-10">
        <div className="flex items-center justify-center gap-3 mb-1">
          <Moon className="text-amber-300" size={22} strokeWidth={1.5} />
          <h1 className="display text-3xl text-amber-200" style={{textShadow: "0 0 20px rgba(201,169,97,0.3)"}}>
            SEPTIMA
          </h1>
          <Moon className="text-amber-300" size={22} strokeWidth={1.5} style={{transform: "scaleX(-1)"}} />
        </div>
        <p className="text-xs tracking-[0.3em] text-amber-200/50 display">
          ASYSTENT ROZGRYWKI
        </p>
        {screen !== "home" ? (
          <button
            onClick={() => setScreen("home")}
            className="text-xs mt-2 text-indigo-200/70 italic hover:text-amber-200 underline decoration-dotted decoration-amber-500/30 underline-offset-2"
            title="Zmień ustawienia"
          >
            Wariant {variant === "basic" ? "Podstawowy" : "Pełny"} · {players === "solo" ? "Solo" : `${players} graczy`}
          </button>
        ) : (
          <p className="text-xs mt-2 text-indigo-200/60 italic">
            Wariant {variant === "basic" ? "Podstawowy" : "Pełny"} · {players === "solo" ? "Solo" : `${players} graczy`}
          </p>
        )}
        {screen !== "home" && (
          <button
            onClick={reset}
            className="absolute top-4 right-4 text-amber-200/50 hover:text-amber-200"
            title="Reset"
          >
            <RotateCcw size={18} />
          </button>
        )}
      </header>

      {/* TABS (only when playing) */}
      {screen === "playing" && (
        <nav className="sticky top-0 z-20 bg-[#0d0a1f]/95 backdrop-blur-sm border-b gold-border overflow-x-auto">
          <div className="flex text-xs min-w-full">
            {(() => {
              const tabs = [
                { id: "game", label: "Faza", Icon: Moon },
                { id: "actions", label: "Akcje", Icon: BookOpen },
                { id: "witches", label: "Wiedźmy", Icon: Users },
              ];
              if (variant === "full" && expansions.shapeshifting) {
                tabs.push({ id: "animals", label: "Zwierzęta", Icon: Sparkles });
              }
              if (variant === "full" && expansions.omens) {
                tabs.push({ id: "omens", label: "Omeny", Icon: Eye });
              }
              tabs.push({ id: "rules", label: "Zasady", Icon: ListChecks });
              tabs.push({ id: "score", label: "Koniec", Icon: Trophy });
              return tabs.map(({ id, label, Icon }) => (
                <button
                  key={id}
                  onClick={() => setTab(id)}
                  className={`flex-1 min-w-[72px] py-3 flex flex-col items-center gap-1 transition-colors display tracking-widest ${
                    tab === id
                      ? "text-amber-200 border-b-2 border-amber-400 bg-amber-500/5"
                      : "text-amber-200/40"
                  }`}
                >
                  <Icon size={16} strokeWidth={1.5} />
                  <span className="text-[10px]">{label}</span>
                </button>
              ));
            })()}
          </div>
        </nav>
      )}

      {/* MAIN */}
      <main className="relative z-10 max-w-2xl mx-auto px-4 py-6 pb-24 scroll-texture">
        {screen === "home" && (
          <HomeScreen
            onStart={() => setScreen("setup")}
            onPlay={() => setScreen("playing")}
            variant={variant}
            setVariant={setVariant}
            players={players}
            setPlayers={setPlayers}
            expansions={expansions}
            setExpansions={setExpansions}
          />
        )}

        {screen === "setup" && (
          <SetupScreen
            checked={setupChecked}
            onToggle={(key) =>
              setSetupChecked((c) => ({ ...c, [key]: !c[key] }))
            }
            onDone={() => setScreen("playing")}
            onBack={() => setScreen("home")}
            variant={variant}
            players={players}
            expansions={expansions}
          />
        )}

        {screen === "playing" && tab === "game" && (
          <GameTracker
            season={season}
            phase={phase}
            step={step}
            variant={variant}
            players={players}
            expansions={expansions}
            activeOmens={activeOmens}
            setActiveOmens={setActiveOmens}
            onNext={nextStep}
            onPrev={prevStep}
            onJumpStep={(s) => setStep(s)}
            onJumpPhase={(p) => {
              setPhase(p);
              setStep("A");
            }}
            onJumpSeason={(s) => {
              setSeason(s);
              setPhase(1);
              setStep(s === 1 ? "A" : "prepSeason");
            }}
            onOpenCalculator={() => setTab("score")}
          />
        )}

        {screen === "playing" && tab === "actions" && (
          <ActionsRef
            expanded={expandedAction}
            onToggle={(i) => setExpandedAction(expandedAction === i ? null : i)}
            variant={variant}
            expansions={expansions}
          />
        )}

        {screen === "playing" && tab === "witches" && (
          <WitchesRef
            expanded={expandedWitch}
            onToggle={(i) => setExpandedWitch(expandedWitch === i ? null : i)}
            variant={variant}
          />
        )}

        {screen === "playing" && tab === "animals" && variant === "full" && expansions.shapeshifting && (
          <AnimalsRef
            expanded={expandedAction}
            onToggle={(i) => setExpandedAction(expandedAction === i ? null : i)}
          />
        )}

        {screen === "playing" && tab === "omens" && variant === "full" && expansions.omens && (
          <OmensRef
            expanded={expandedAction}
            onToggle={(i) => setExpandedAction(expandedAction === i ? null : i)}
            players={players}
          />
        )}

        {screen === "playing" && tab === "rules" && <RulesRef />}

        {screen === "playing" && tab === "score" && (
          <ScoreCalculator
            players={players}
            variant={variant}
            expansions={expansions}
            scoring={scoring}
            setScoring={setScoring}
            onBack={() => setTab("game")}
          />
        )}
      </main>

      <ElementModal termKey={activeTerm} onClose={() => setActiveTerm(null)} />
    </div>
    </TermContext.Provider>
  );
}

// ============ SCREENS ============

function HomeScreen({ onStart, onPlay, variant, setVariant, players, setPlayers, expansions, setExpansions }) {
  const variantOptions = [
    { id: "basic", label: "Podstawowy", desc: "Uproszczone zasady — polecane na pierwszą rozgrywkę" },
    { id: "full", label: "Pełny", desc: "Wszystkie komponenty, Rytuał, Czary, Budynki" },
  ];
  const playerOptions = [
    { id: "solo", label: "Solo", desc: "Przeciwko Czarnej Wdowie" },
    { id: 2, label: "2 graczy", desc: "Z nakładką Septimy" },
    { id: 3, label: "3 graczy" },
    { id: 4, label: "4 graczy" },
  ];

  // Solo wymaga Pełnego wariantu
  const soloLocked = players === "solo";

  return (
    <div className="space-y-5 pt-4">
      <div className="parchment rounded-lg p-6 text-center">
        <p className="body-serif italic text-amber-100/80 leading-relaxed text-base">
          „Cóż za spotkanie, moje drogie Wiedźmy! Mój czas dobiega końca
          i wkrótce będę musiała przekazać której<i>ś</i> z was mój tytuł...
          Naprzód, oprowadzę was po Noktenburgu i nauczę co jest czym."
        </p>
        <p className="text-xs tracking-[0.3em] mt-3 text-amber-200/50 display">
          — Wrona
        </p>
      </div>

      {/* Wybór wariantu */}
      <div className="parchment rounded-lg p-4">
        <h3 className="display tracking-widest text-amber-200 text-sm mb-3 flex items-center gap-2">
          <BookOpen size={14} /> WARIANT GRY
        </h3>
        <div className="grid grid-cols-2 gap-2">
          {variantOptions.map((v) => {
            const active = variant === v.id;
            const locked = soloLocked && v.id === "basic";
            return (
              <button
                key={v.id}
                onClick={() => {
                  if (locked) return;
                  setVariant(v.id);
                }}
                disabled={locked}
                className={`text-left p-3 rounded-lg border transition-all ${
                  active
                    ? "gold-border bg-amber-500/10 step-glow"
                    : locked
                    ? "border-amber-900/30 opacity-30 cursor-not-allowed"
                    : "border-amber-900/40 hover:bg-amber-500/5"
                }`}
              >
                <div className="flex items-center gap-2 mb-1">
                  {active ? (
                    <div className="w-4 h-4 rounded-full bg-amber-500 flex items-center justify-center flex-shrink-0">
                      <Check size={10} className="text-[#0d0a1f]" strokeWidth={3} />
                    </div>
                  ) : (
                    <div className="w-4 h-4 rounded-full border gold-border flex-shrink-0" />
                  )}
                  <span className="display text-sm text-amber-100">{v.label}</span>
                </div>
                <p className="text-xs body-serif text-amber-100/65 leading-snug">
                  {v.desc}
                </p>
              </button>
            );
          })}
        </div>
        {soloLocked && (
          <p className="text-xs italic text-amber-200/60 body-serif mt-3">
            Wariant Solo wymaga Pełnego wariantu zasad.
          </p>
        )}
      </div>

      {/* Wybór liczby graczy */}
      <div className="parchment rounded-lg p-4">
        <h3 className="display tracking-widest text-amber-200 text-sm mb-3 flex items-center gap-2">
          <Users size={14} /> LICZBA GRACZY
        </h3>
        <div className="grid grid-cols-2 gap-2">
          {playerOptions.map((p) => {
            const active = players === p.id;
            return (
              <button
                key={p.id}
                onClick={() => {
                  setPlayers(p.id);
                  // Solo wymusza Pełny wariant
                  if (p.id === "solo" && variant === "basic") {
                    setVariant("full");
                  }
                }}
                className={`text-left p-3 rounded-lg border transition-all ${
                  active
                    ? "gold-border bg-amber-500/10 step-glow"
                    : "border-amber-900/40 hover:bg-amber-500/5"
                }`}
              >
                <div className="flex items-center gap-2 mb-1">
                  {active ? (
                    <div className="w-4 h-4 rounded-full bg-amber-500 flex items-center justify-center flex-shrink-0">
                      <Check size={10} className="text-[#0d0a1f]" strokeWidth={3} />
                    </div>
                  ) : (
                    <div className="w-4 h-4 rounded-full border gold-border flex-shrink-0" />
                  )}
                  <span className="display text-sm text-amber-100">{p.label}</span>
                </div>
                {p.desc && (
                  <p className="text-xs body-serif text-amber-100/65 leading-snug">
                    {p.desc}
                  </p>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Rozszerzenia — tylko dla wariantu Pełnego */}
      {variant === "full" && (
        <div className="parchment rounded-lg p-4">
          <h3 className="display tracking-widest text-amber-200 text-sm mb-3 flex items-center gap-2">
            <Sparkles size={14} /> DODATEK
          </h3>
          <p className="text-xs body-serif text-amber-100/60 italic mb-3">
            Zmiennokształtność i Omeny — dwa niezależne moduły z dodatku, które można łączyć.
          </p>
          <div className="space-y-2">
            <button
              onClick={() => setExpansions({ ...expansions, shapeshifting: !expansions.shapeshifting })}
              className={`w-full text-left p-3 rounded-lg border transition-all ${
                expansions.shapeshifting
                  ? "gold-border bg-amber-500/10 step-glow"
                  : "border-amber-900/40 hover:bg-amber-500/5"
              }`}
            >
              <div className="flex items-center gap-2 mb-1">
                {expansions.shapeshifting ? (
                  <div className="w-4 h-4 rounded bg-amber-500 flex items-center justify-center flex-shrink-0">
                    <Check size={10} className="text-[#0d0a1f]" strokeWidth={3} />
                  </div>
                ) : (
                  <div className="w-4 h-4 rounded border gold-border flex-shrink-0" />
                )}
                <span className="display text-sm text-amber-100">Zmiennokształtność</span>
              </div>
              <p className="text-xs body-serif text-amber-100/65 leading-snug pl-6">
                Liderzy mogą przybierać Zwierzęcą Postać. Karta Akcji Śpiewu zostaje zastąpiona Zmianą Kształtu.
              </p>
            </button>
            <button
              onClick={() => setExpansions({ ...expansions, omens: !expansions.omens })}
              className={`w-full text-left p-3 rounded-lg border transition-all ${
                expansions.omens
                  ? "gold-border bg-amber-500/10 step-glow"
                  : "border-amber-900/40 hover:bg-amber-500/5"
              }`}
            >
              <div className="flex items-center gap-2 mb-1">
                {expansions.omens ? (
                  <div className="w-4 h-4 rounded bg-amber-500 flex items-center justify-center flex-shrink-0">
                    <Check size={10} className="text-[#0d0a1f]" strokeWidth={3} />
                  </div>
                ) : (
                  <div className="w-4 h-4 rounded border gold-border flex-shrink-0" />
                )}
                <span className="display text-sm text-amber-100">Omeny</span>
              </div>
              <p className="text-xs body-serif text-amber-100/65 leading-snug pl-6">
                Losowe wydarzenia w każdej Porze Roku — pozytywne lub negatywne, zależnie od sumy Podejrzeń graczy.
              </p>
            </button>
          </div>
        </div>
      )}

      <button
        onClick={onStart}
        className="btn-gold w-full py-4 rounded-lg display text-sm"
      >
        ROZPOCZNIJ PRZYGOTOWANIE
      </button>

      <button
        onClick={onPlay}
        className="w-full py-3 rounded-lg border gold-border text-amber-200/80 display text-xs tracking-widest hover:bg-amber-500/5"
      >
        POMIŃ — GRA JUŻ TRWA
      </button>

      <div className="parchment rounded-lg p-5 mt-4">
        <h3 className="display text-sm tracking-widest text-amber-200 mb-3 flex items-center gap-2">
          <Sparkles size={14} /> STRUKTURA ROZGRYWKI
        </h3>
        <ul className="space-y-2 text-base text-amber-100/80 body-serif">
          <li className="flex gap-2"><span className="text-amber-400">◆</span>4 Pory Roku: Jesień → Zima → Wiosna → Lato</li>
          <li className="flex gap-2"><span className="text-amber-400">◆</span>Każda Pora Roku = 5 Faz Księżyca + Proces</li>
          <li className="flex gap-2"><span className="text-amber-400">◆</span>Każda Faza = 5 kroków (A–E)</li>
          <li className="flex gap-2"><span className="text-amber-400">◆</span>Po Procesie Lata następuje KONIEC GRY</li>
        </ul>
      </div>
    </div>
  );
}

function SetupScreen({ checked, onToggle, onDone, onBack, variant, players, expansions }) {
  const common = getSetupCommon(variant, players, expansions);
  const player = getSetupPlayer(variant, players, expansions);
  const totalItems = common.length + player.length;
  const done = Object.values(checked).filter(Boolean).length;
  const pct = Math.round((done / totalItems) * 100);

  const variantLabel = variant === "basic" ? "Podstawowy" : "Pełny";
  const playersLabel = players === "solo" ? "Solo" : `${players} graczy`;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <button
          onClick={onBack}
          className="flex items-center gap-1 text-amber-200/60 text-sm display tracking-widest"
        >
          <ChevronLeft size={16} /> WSTECZ
        </button>
        <span className="text-xs text-amber-200/60 display tracking-widest">
          {done}/{totalItems} — {pct}%
        </span>
      </div>

      <div className="parchment rounded-lg px-4 py-3 text-center">
        <span className="text-xs display tracking-[0.2em] text-amber-200/70">
          WARIANT {variantLabel.toUpperCase()} · {playersLabel.toUpperCase()}
        </span>
      </div>

      <div className="h-1 bg-amber-900/30 rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-amber-600 to-amber-300 transition-all"
          style={{ width: `${pct}%` }}
        />
      </div>

      <SetupSection
        title="PRZYGOTOWANIE WSPÓLNE"
        subtitle="Wykonajcie raz, razem"
        items={common}
        prefix="c"
        checked={checked}
        onToggle={onToggle}
      />

      <SetupSection
        title={players === "solo" ? "PRZYGOTOWANIE GRACZA (SOLO)" : "PRZYGOTOWANIE GRACZA"}
        subtitle={players === "solo" ? "Przygotuj siebie — Czarna Wdowa ma osobny setup" : "Każdy gracz wykonuje osobno"}
        items={player}
        prefix="p"
        checked={checked}
        onToggle={onToggle}
      />

      <button
        onClick={onDone}
        className="btn-gold w-full py-4 rounded-lg display text-sm"
      >
        GOTOWI — ZACZNIJMY GRAĆ
      </button>
    </div>
  );
}

function SetupSection({ title, subtitle, items, prefix, checked, onToggle }) {
  return (
    <div className="parchment rounded-lg overflow-hidden">
      <div className="p-4 border-b gold-border bg-amber-900/10">
        <h2 className="display tracking-widest text-amber-200 text-sm">{title}</h2>
        <p className="text-xs text-amber-200/50 italic mt-1">{subtitle}</p>
      </div>
      <ol className="divide-y divide-amber-900/20">
        {items.map((item, i) => {
          const key = `${prefix}${i}`;
          const isChecked = checked[key];
          return (
            <li
              key={key}
              onClick={() => onToggle(key)}
              className={`p-4 flex gap-3 cursor-pointer transition-colors ${
                isChecked ? "bg-amber-500/5 opacity-60" : "hover:bg-amber-500/5"
              }`}
            >
              <div className="flex-shrink-0 mt-0.5">
                {isChecked ? (
                  <div className="w-6 h-6 rounded-full bg-amber-500 flex items-center justify-center">
                    <Check size={14} className="text-[#0d0a1f]" strokeWidth={3} />
                  </div>
                ) : (
                  <div className="w-6 h-6 rounded-full border gold-border flex items-center justify-center text-xs text-amber-200/60 display">
                    {i + 1}
                  </div>
                )}
              </div>
              <div className="flex-1">
                <h3
                  className={`display text-sm mb-1 ${
                    isChecked ? "line-through text-amber-200/50" : "text-amber-100"
                  }`}
                >
                  {item.title}
                </h3>
                <p className="text-base body-serif text-amber-100/75 leading-relaxed">
                  <LinkedText>{item.desc}</LinkedText>
                </p>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

// ============ GAME TRACKER ============

function OmenBanner({ season, omen, onSet, onClear }) {
  const [picking, setPicking] = useState(false);

  if (!omen) {
    return (
      <div className="parchment rounded-lg overflow-hidden">
        <button
          onClick={() => setPicking(!picking)}
          className="w-full p-3 flex items-center gap-3 hover:bg-amber-500/5 transition-colors"
        >
          <OmenCard variant="neutral" size={36} />
          <div className="flex-1 text-left">
            <div className="display text-sm text-amber-200 tracking-wider">AKTYWNY OMEN</div>
            <div className="text-xs body-serif text-amber-100/60 italic">
              {picking ? "Wybierz kartę i stronę" : "Dotknij, by wybrać Omen dla tej Pory Roku"}
            </div>
          </div>
          <ChevronRight size={16} className={`text-amber-200/40 transition-transform ${picking ? "rotate-90" : ""}`} />
        </button>
        {picking && (
          <div className="px-3 pb-3 space-y-2 border-t gold-border pt-3 max-h-96 overflow-y-auto">
            <p className="text-xs italic text-amber-200/60 body-serif">
              Wybierz Omen, który wylosowaliście na tę Porę Roku, i zdecydujcie, którą stronę aktywować (zależnie od sumy Podejrzeń).
            </p>
            {OMENS.map((o) => (
              <div key={o.id} className="border border-amber-900/40 rounded-lg p-2">
                <div className="text-xs display tracking-widest text-amber-300/70 mb-2">
                  {o.positiveName.split(" ")[0].toUpperCase()} / {o.negativeName.split(" ")[0].toUpperCase()}
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => {
                      onSet({ id: o.id, side: "positive" });
                      setPicking(false);
                    }}
                    className="p-2 rounded border border-emerald-500/30 bg-emerald-500/5 text-left hover:bg-emerald-500/10"
                  >
                    <div className="text-[9px] display tracking-widest text-emerald-300 mb-0.5">POZYTYWNY</div>
                    <div className="display text-xs text-amber-100 leading-tight">{o.positiveName}</div>
                  </button>
                  <button
                    onClick={() => {
                      onSet({ id: o.id, side: "negative" });
                      setPicking(false);
                    }}
                    className="p-2 rounded border border-red-500/30 bg-red-500/5 text-left hover:bg-red-500/10"
                  >
                    <div className="text-[9px] display tracking-widest text-red-300 mb-0.5">NEGATYWNY</div>
                    <div className="display text-xs text-amber-100 leading-tight">{o.negativeName}</div>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  const omenData = OMENS.find((o) => o.id === omen.id);
  const isPositive = omen.side === "positive";

  return (
    <div
      className="parchment rounded-lg p-3"
      style={{ borderColor: isPositive ? "rgba(52, 211, 153, 0.4)" : "rgba(248, 113, 113, 0.4)" }}
    >
      <div className="flex items-center gap-3 mb-2">
        <OmenCard variant={isPositive ? "positive" : "negative"} size={40} />
        <div className="flex-1 min-w-0">
          <div className={`text-[10px] display tracking-widest ${isPositive ? "text-emerald-300" : "text-red-300"}`}>
            OMEN · {isPositive ? "POZYTYWNY" : "NEGATYWNY"}
          </div>
          <div className="display text-amber-100 text-sm truncate">
            {isPositive ? omenData.positiveName : omenData.negativeName}
          </div>
        </div>
        <button
          onClick={() => onSet({ id: omen.id, side: isPositive ? "negative" : "positive" })}
          className="text-amber-200/50 hover:text-amber-200 p-1 text-xs display tracking-wider"
          title="Odwróć kartę"
        >
          ⇅
        </button>
        <button
          onClick={onClear}
          className="text-amber-200/40 hover:text-amber-200 p-1"
          title="Usuń Omen"
        >
          <X size={16} />
        </button>
      </div>
      <p className="text-sm body-serif text-amber-50/85 leading-relaxed">
        <LinkedText>{isPositive ? omenData.positiveEffect : omenData.negativeEffect}</LinkedText>
      </p>
      <p className="text-xs body-serif italic mt-2 text-amber-100/50">
        {isPositive ? "Efekt opcjonalny dla wszystkich graczy." : "Efekt obowiązkowy dla wszystkich graczy."}
      </p>
    </div>
  );
}

function GameTracker({ season, phase, step, variant, players, expansions = {}, activeOmens = {}, setActiveOmens, onNext, onPrev, onJumpStep, onJumpPhase, onJumpSeason, onOpenCalculator }) {
  const seasonObj = SEASONS[season - 1];
  const { Icon: SeasonIcon } = seasonObj;

  const isSpecial = ["process", "endSeason", "prepSeason"].includes(step);
  const hasOmens = variant === "full" && expansions.omens && season >= 2;
  const currentOmen = activeOmens[season];

  return (
    <div className="space-y-5">
      {/* SEASON SELECTOR */}
      <div className="grid grid-cols-4 gap-2">
        {SEASONS.map((s) => {
          const { Icon } = s;
          const active = season === s.id;
          return (
            <button
              key={s.id}
              onClick={() => onJumpSeason(s.id)}
              className={`py-3 rounded-lg border transition-all flex flex-col items-center gap-1 ${
                active
                  ? "gold-border bg-amber-500/10 step-glow"
                  : "border-amber-900/40 opacity-50"
              }`}
            >
              <Icon className={s.color} size={20} strokeWidth={1.5} />
              <span className="text-xs display tracking-wider">{s.name}</span>
            </button>
          );
        })}
      </div>

      {/* OMEN BANNER (jeśli moduł aktywny i sezon ≥ 2) */}
      {hasOmens && (
        <OmenBanner
          season={season}
          omen={currentOmen}
          onSet={(data) => setActiveOmens({ ...activeOmens, [season]: data })}
          onClear={() => {
            const next = { ...activeOmens };
            delete next[season];
            setActiveOmens(next);
          }}
        />
      )}

      {/* PHASE STRIP */}
      {!isSpecial && (
        <div className="parchment rounded-lg p-3">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs display tracking-widest text-amber-200/70">
              FAZA KSIĘŻYCA
            </span>
            <span className="text-xs text-amber-200/50 italic">
              {phase} z 5
            </span>
          </div>
          <div className="grid grid-cols-5 gap-1.5">
            {[1, 2, 3, 4, 5].map((p) => (
              <button
                key={p}
                onClick={() => onJumpPhase(p)}
                className={`py-2 rounded display text-xs transition-all ${
                  p === phase
                    ? "bg-amber-500 text-[#0d0a1f] font-bold"
                    : p < phase
                    ? "bg-amber-900/40 text-amber-200/40"
                    : "bg-amber-900/20 text-amber-200/50"
                }`}
              >
                {p}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* STEP STRIP */}
      {!isSpecial && (
        <div className="flex gap-1.5">
          {MOON_STEPS.map((s) => {
            const active = s.id === step;
            const { Icon } = s;
            return (
              <button
                key={s.id}
                onClick={() => onJumpStep(s.id)}
                className={`flex-1 py-2.5 rounded-lg border transition-all flex flex-col items-center gap-0.5 ${
                  active
                    ? "gold-border bg-amber-500/15 step-glow"
                    : "border-amber-900/30 opacity-50"
                }`}
              >
                <Icon size={14} strokeWidth={1.5} className={active ? s.color : "text-amber-200/40"} />
                <span className="text-[10px] display">{s.id}</span>
              </button>
            );
          })}
        </div>
      )}

      {/* CURRENT STEP CARD */}
      <StepCard
        season={seasonObj}
        SeasonIcon={SeasonIcon}
        step={step}
        phase={phase}
        variant={variant}
        players={players}
        onOpenCalculator={onOpenCalculator}
      />

      {/* NAV */}
      <div className="flex gap-3">
        <button
          onClick={onPrev}
          className="flex-1 py-3 rounded-lg border gold-border text-amber-200/80 display text-xs tracking-widest flex items-center justify-center gap-2"
        >
          <ChevronLeft size={16} /> WSTECZ
        </button>
        <button
          onClick={onNext}
          className="flex-[2] btn-gold py-3 rounded-lg display text-xs flex items-center justify-center gap-2"
          disabled={season === 4 && step === "endSeason"}
        >
          {season === 4 && step === "process" ? "KONIEC GRY" : "DALEJ"} <ChevronRight size={16} />
        </button>
      </div>
    </div>
  );
}

function StepCard({ season, SeasonIcon, step, phase, variant, players, onOpenCalculator }) {
  const processSteps = getProcessSteps(variant, players);
  const endSeasonSteps = getEndSeasonSteps(variant);
  const prepSeasonSteps = getPrepSeasonSteps(variant, players);
  // Regular moon step A-E
  const moonStep = MOON_STEPS.find((s) => s.id === step);

  if (moonStep) {
    const { Icon } = moonStep;
    return (
      <div className="parchment rounded-lg p-5 step-glow">
        <div className="flex items-center gap-3 mb-3">
          <SeasonIcon className={season.color} size={18} strokeWidth={1.5} />
          <span className="text-xs display tracking-widest text-amber-200/60">
            {season.name.toUpperCase()} · FAZA {phase} · KROK {step}
          </span>
        </div>
        <div className="flex items-start gap-3 mb-4">
          <Icon className={moonStep.color} size={28} strokeWidth={1.5} />
          <div>
            <h2 className="display text-xl text-amber-100">
              {moonStep.name}
            </h2>
            <p className="text-base text-amber-100/70 italic body-serif mt-1">
              <LinkedText>{moonStep.summary}</LinkedText>
            </p>
          </div>
        </div>
        <div className="space-y-2 mt-5 border-t gold-border pt-4">
          {moonStep.details.map((d, i) => (
            <p key={i} className="text-base body-serif text-amber-50/85 leading-relaxed whitespace-pre-line">
              <LinkedText>{d}</LinkedText>
            </p>
          ))}
        </div>
      </div>
    );
  }

  if (step === "process") {
    return (
      <div className="parchment rounded-lg p-5 step-glow">
        <div className="flex items-center gap-3 mb-3">
          <SeasonIcon className={season.color} size={18} strokeWidth={1.5} />
          <span className="text-xs display tracking-widest text-amber-200/60">
            {season.name.toUpperCase()} · PROCES
          </span>
        </div>
        <div className="flex items-start gap-3 mb-4">
          <Gavel className="text-red-400" size={28} strokeWidth={1.5} />
          <div>
            <h2 className="display text-xl text-amber-100">Proces Czarownic</h2>
            <p className="text-base text-amber-100/70 italic body-serif mt-1">
              Mieszkańcy Miasta zbierają się, by osądzić Wiedźmę.
            </p>
          </div>
        </div>
        <ol className="space-y-3 mt-5 border-t gold-border pt-4">
          {processSteps.map((s, i) => (
            <li key={i} className="flex gap-3">
              <span className="flex-shrink-0 w-6 h-6 rounded-full border gold-border flex items-center justify-center text-xs display text-amber-200">
                {i + 1}
              </span>
              <p className="text-base body-serif text-amber-50/85 leading-relaxed whitespace-pre-line flex-1">
                <LinkedText>{s}</LinkedText>
              </p>
            </li>
          ))}
        </ol>
      </div>
    );
  }

  if (step === "endSeason") {
    const isLastSeason = season.id === 4;
    return (
      <div className="parchment rounded-lg p-5 step-glow">
        <div className="flex items-center gap-3 mb-3">
          <SeasonIcon className={season.color} size={18} strokeWidth={1.5} />
          <span className="text-xs display tracking-widest text-amber-200/60">
            {season.name.toUpperCase()} · KONIEC PORY ROKU
          </span>
        </div>
        {isLastSeason ? (
          <EndGameCard onOpenCalculator={onOpenCalculator} />
        ) : (
          <>
            <div className="flex items-start gap-3 mb-4">
              <RotateCcw className="text-indigo-300" size={28} strokeWidth={1.5} />
              <div>
                <h2 className="display text-xl text-amber-100">Zakończenie Pory Roku</h2>
                <p className="text-base text-amber-100/70 italic body-serif mt-1">
                  Przygotowanie do następnej Pory.
                </p>
              </div>
            </div>
            <ol className="space-y-3 mt-5 border-t gold-border pt-4">
              {endSeasonSteps.map((s, i) => (
                <li key={i} className="flex gap-3">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full border gold-border flex items-center justify-center text-xs display text-amber-200">
                    {i + 1}
                  </span>
                  <p className="text-base body-serif text-amber-50/85 leading-relaxed flex-1">
                    <LinkedText>{s}</LinkedText>
                  </p>
                </li>
              ))}
            </ol>
          </>
        )}
      </div>
    );
  }

  if (step === "prepSeason") {
    return (
      <div className="parchment rounded-lg p-5 step-glow">
        <div className="flex items-center gap-3 mb-3">
          <SeasonIcon className={season.color} size={18} strokeWidth={1.5} />
          <span className="text-xs display tracking-widest text-amber-200/60">
            {season.name.toUpperCase()} · PRZYGOTOWANIE
          </span>
        </div>
        <div className="flex items-start gap-3 mb-4">
          <Sparkles className="text-amber-300" size={28} strokeWidth={1.5} />
          <div>
            <h2 className="display text-xl text-amber-100">Przygotowanie Pory Roku</h2>
            <p className="text-base text-amber-100/70 italic body-serif mt-1">
              Pomiń ten krok w Jesieni (1. Pora Roku).
            </p>
          </div>
        </div>
        <ol className="space-y-3 mt-5 border-t gold-border pt-4">
          {prepSeasonSteps.map((s, i) => (
            <li key={i} className="flex gap-3">
              <span className="flex-shrink-0 w-6 h-6 rounded-full border gold-border flex items-center justify-center text-xs display text-amber-200">
                {i + 1}
              </span>
              <p className="text-base body-serif text-amber-50/85 leading-relaxed whitespace-pre-line flex-1">
                <LinkedText>{s}</LinkedText>
              </p>
            </li>
          ))}
        </ol>
      </div>
    );
  }

  return null;
}

function EndGameCard({ onOpenCalculator }) {
  return (
    <>
      <div className="flex items-start gap-3 mb-4">
        <Trophy className="text-amber-300" size={28} strokeWidth={1.5} />
        <div>
          <h2 className="display text-xl text-amber-100">Koniec Gry</h2>
          <p className="text-base text-amber-100/70 italic body-serif mt-1">
            Podliczcie punkty — nowa Septima zostanie wybrana!
          </p>
        </div>
      </div>

      {onOpenCalculator && (
        <button
          onClick={onOpenCalculator}
          className="btn-gold w-full py-3 rounded-lg display text-sm mb-4 flex items-center justify-center gap-2"
        >
          <Trophy size={16} /> OTWÓRZ KALKULATOR PUNKTÓW
        </button>
      )}

      <div className="bg-amber-500/10 border gold-border rounded-lg p-3 mb-4">
        <p className="text-sm body-serif text-amber-100/85 leading-relaxed">
          <strong className="display text-amber-200">Uwaga:</strong> w Lecie
          zamiast Głosów Tłumu przechodzicie bezpośrednio do podliczania.
          Odwróćcie Arkusz Pomocy Procesu i Punktacji na stronę „Punktacja
          Końcowa".
        </p>
      </div>

      <div className="space-y-3 mt-5 border-t gold-border pt-4">
        <h3 className="display tracking-widest text-amber-200 text-xs">
          PUNKTY WIEDZY ZA GŁOSY TŁUMU (tylko Jesień/Zima/Wiosna)
        </h3>
        <div className="text-base body-serif text-amber-50/85">
          <div>3–4 Lojalnych w Tłumie → <strong>3 pkt</strong></div>
          <div>5–6 Lojalnych w Tłumie → <strong>7 pkt</strong></div>
        </div>
      </div>

      <ul className="space-y-3 mt-5 border-t gold-border pt-4">
        {END_GAME_SCORING.map((s, i) => (
          <li key={i} className="flex gap-3">
            <span className="flex-shrink-0 text-xl">{s.icon}</span>
            <div className="flex-1">
              <h4 className="display text-sm text-amber-200">{s.label}</h4>
              <p className="text-base body-serif text-amber-50/80">{s.desc}</p>
            </div>
          </li>
        ))}
      </ul>

      <div className="mt-5 p-3 border gold-border rounded-lg bg-indigo-500/5">
        <p className="text-base body-serif text-amber-100/85 leading-relaxed">
          <strong className="display text-amber-200">Zwycięzca:</strong> gracz
          z największą liczbą punktów Wiedzy. Remis → więcej Wiedźm. Dalszy
          remis → dzielicie tytuł Septimy.
        </p>
      </div>
    </>
  );
}

// ============ REFERENCES ============

function ActionsRef({ expanded, onToggle, variant, expansions = {} }) {
  let availableActions = ACTIONS.filter((a) => variant === "full" || !a.fullOnly);
  // Zmiennokształtność: Śpiew zostaje zastąpiony Zmianą Kształtu
  if (variant === "full" && expansions.shapeshifting) {
    availableActions = availableActions.map((a) =>
      a.name === "Śpiew" ? SHAPESHIFT_ACTION : a
    );
  }
  const subtitle =
    variant === "full"
      ? `9 kart Akcji w wariancie Pełnym${expansions.shapeshifting ? " (ze Zmianą Kształtu zamiast Śpiewu)" : ""}. Dotknij, by zobaczyć szczegóły.`
      : "8 kart Akcji w wariancie Podstawowym (bez Rytuału). Dotknij, by zobaczyć szczegóły.";

  return (
    <div className="space-y-3">
      <div className="parchment rounded-lg p-4">
        <h2 className="display tracking-widest text-amber-200 text-sm mb-1">
          KARTY AKCJI
        </h2>
        <p className="text-xs text-amber-200/60 italic body-serif">
          {subtitle}
        </p>
      </div>
      {availableActions.map((a, i) => {
        const { Icon } = a;
        const isOpen = expanded === i;
        return (
          <button
            key={a.name}
            onClick={() => onToggle(i)}
            className="parchment rounded-lg p-4 w-full text-left transition-all"
          >
            <div className="flex items-center gap-3">
              <Icon className="text-amber-300 flex-shrink-0" size={22} strokeWidth={1.5} />
              <div className="flex-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <h3 className="display text-amber-100 text-base">
                    {a.name}
                  </h3>
                  {a.fullOnly && (
                    <span className="text-[9px] display tracking-wider text-amber-300 border gold-border rounded px-1.5 py-0.5">
                      PEŁNY
                    </span>
                  )}
                  {a.expansionOnly && (
                    <span className="text-[9px] display tracking-wider text-emerald-300 border border-emerald-500/50 rounded px-1.5 py-0.5">
                      DODATEK
                    </span>
                  )}
                </div>
                {!isOpen && (
                  <p className="text-sm body-serif text-amber-100/70 mt-0.5 line-clamp-2">
                    {a.main}
                  </p>
                )}
              </div>
              <ChevronRight
                className={`text-amber-200/40 transition-transform ${isOpen ? "rotate-90" : ""}`}
                size={16}
              />
            </div>
            {isOpen && (
              <div className="mt-4 pt-4 border-t gold-border space-y-3">
                <div>
                  <span className="display text-xs tracking-widest text-amber-300">
                    GŁÓWNA UMIEJĘTNOŚĆ
                  </span>
                  <p className="text-base body-serif text-amber-50/90 mt-1">
                    <LinkedText>{a.main}</LinkedText>
                  </p>
                </div>
                <div>
                  <span className="display text-xs tracking-widest text-emerald-300">
                    BONUS ZA DOPASOWANIE
                  </span>
                  <p className="text-base body-serif text-amber-50/90 mt-1">
                    <LinkedText>{a.bonus}</LinkedText>
                  </p>
                </div>
                <div className="bg-indigo-500/10 rounded p-2">
                  <span className="display text-xs tracking-widest text-indigo-200">
                    WSKAZÓWKA
                  </span>
                  <p className="text-base body-serif text-amber-50/85 mt-1 italic">
                    <LinkedText>{a.note}</LinkedText>
                  </p>
                </div>
              </div>
            )}
          </button>
        );
      })}
    </div>
  );
}

function WitchesRef({ expanded, onToggle, variant }) {
  const isFull = variant === "full";
  return (
    <div className="space-y-3">
      <div className="parchment rounded-lg p-4">
        <h2 className="display tracking-widest text-amber-200 text-sm mb-1">
          UMIEJĘTNOŚCI WIEDŹM
        </h2>
        <p className="text-xs text-amber-200/60 italic body-serif">
          24 Wiedźmy — używaj umiejętności tylko gdy spełniony jest
          Warunek. Max 4 Wiedźmy w Zgromadzeniu.
          {!isFull && " Wiedźmy oznaczone PEŁNY są nieaktywne w tym wariancie."}
        </p>
      </div>
      {WITCHES.map((w, i) => {
        const isOpen = expanded === i;
        const disabled = !isFull && w.ritualDependent;
        return (
          <button
            key={w.name}
            onClick={() => onToggle(i)}
            className={`parchment rounded-lg p-3 w-full text-left ${disabled ? "opacity-50" : ""}`}
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-amber-900/30 border gold-border flex items-center justify-center display text-xs text-amber-200">
                {w.name.slice(0, 2)}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <h3 className="display text-amber-100 text-sm tracking-widest">
                    {w.name}
                  </h3>
                  {w.ritualDependent && (
                    <span className="text-[9px] display tracking-wider text-amber-300/80 border border-amber-500/40 rounded px-1.5 py-0.5">
                      PEŁNY
                    </span>
                  )}
                </div>
                <p className="text-xs text-amber-200/60 italic body-serif">
                  {w.trigger}
                </p>
              </div>
              <ChevronRight
                className={`text-amber-200/40 transition-transform ${isOpen ? "rotate-90" : ""}`}
                size={16}
              />
            </div>
            {isOpen && (
              <>
                <p className="text-base body-serif text-amber-50/90 mt-3 pt-3 border-t gold-border leading-relaxed">
                  <LinkedText>{w.ability}</LinkedText>
                </p>
                {disabled && (
                  <p className="text-xs body-serif italic text-amber-300/70 mt-2">
                    W wariancie Podstawowym ta umiejętność jest nieaktywna (wymaga toru Rytuału / Czarów).
                  </p>
                )}
              </>
            )}
          </button>
        );
      })}
    </div>
  );
}

function RulesRef() {
  return (
    <div className="space-y-5">
      <ElementsGlossary />

      <RuleCard title="GŁOSY TŁUMU" Icon={Users}>
        <p className="text-sm italic text-amber-100/70 body-serif mb-3">
          Lojalni w Tłumie mogą załatwiać drobne sprawy. Liczba Głosów = liczba
          twoich Lojalnych w Tłumie.
        </p>
        <ul className="space-y-2">
          {CROWD_VOICES.map((v, i) => (
            <li key={i} className="flex justify-between text-base body-serif">
              <span className="text-amber-200/80">{v.cost}</span>
              <span className="text-amber-50/90 text-right flex-1 ml-3">{v.effect}</span>
            </li>
          ))}
        </ul>
      </RuleCard>

      <RuleCard title="ELIKSIRY" Icon={FlaskConical}>
        <ul className="space-y-3">
          {ELIXIRS.map((e, i) => (
            <li key={i} className="flex gap-3 items-start">
              <div className="flex-shrink-0">
                <ElixirBottle type={e.icon} size={40} />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="display text-sm text-amber-200">{e.name}</span>
                  <span className="text-[10px] text-amber-200/50 italic whitespace-nowrap">{e.type}</span>
                </div>
                <p className="text-sm body-serif text-amber-100/75 mt-1 leading-relaxed"><LinkedText>{e.desc}</LinkedText></p>
              </div>
            </li>
          ))}
        </ul>
        <p className="text-sm italic text-amber-100/60 body-serif mt-4 pt-3 border-t gold-border">
          Eliksiry Użytkowe dają 3 pkt Wiedzy natychmiast po uwarzeniu (lub
          użyj efektu). Można z nich korzystać natychmiast po Szybkim Ruchu
          lub po kroku B (Rozpatrzenie Akcji).
        </p>
      </RuleCard>

      <RuleCard title="TORY CHORYCH" Icon={Heart}>
        <p className="text-sm body-serif text-amber-100/80 mb-3">
          Leczenie Chorego → awans na odpowiednim torze → natychmiastowa
          nagroda. Na koniec gry: najwyższy poziom każdego toru + 6 pkt za
          każdy poziom osiągnięty na wszystkich 3 torach jednocześnie.
        </p>
        <div className="space-y-3 text-base body-serif">
          <div className="flex gap-3 items-start">
            <SickToken type="niewidomy" flag="yellow" size={40} />
            <div>
              <strong className="text-amber-200 display text-xs tracking-widest">NIEWIDOMY</strong>
              <p className="text-amber-50/85 text-xs mt-1">5: Wiedźma · 4: 2 Eliksiry Użyt. · 3: Eliksir Uspok. · 2: Maść Latania · 1: −1 Podejrzenie</p>
            </div>
          </div>
          <div className="flex gap-3 items-start">
            <SickToken type="sparalizowany" flag="blue" size={40} />
            <div>
              <strong className="text-amber-200 display text-xs tracking-widest">SPARALIŻOWANY</strong>
              <p className="text-amber-50/85 text-xs mt-1">5: Wiedźma · 4: 3 Kryształy · 3: 2 Kryształy · 2: 2 Składniki · 1: −1 Podejrzenie</p>
            </div>
          </div>
          <div className="flex gap-3 items-start">
            <SickToken type="zainfekowany" flag="yellow" size={40} />
            <div>
              <strong className="text-amber-200 display text-xs tracking-widest">ZAINFEKOWANY</strong>
              <p className="text-amber-50/85 text-xs mt-1">5: Wiedźma · 4: 2 Lojalnych z Tłumu do Komnaty · 3: 2 Lojalnych do Tłumu · 2: 1 Lojalny do Tłumu · 1: −1 Podejrzenie</p>
            </div>
          </div>
        </div>
      </RuleCard>

      <RuleCard title="KONCEPCJE KLUCZOWE" Icon={AlertTriangle}>
        <dl className="space-y-3 text-base body-serif">
          <div>
            <dt className="display text-amber-200 text-xs tracking-widest">DOPASOWANIE</dt>
            <dd className="text-amber-50/85 mt-1"><LinkedText>Gdy ty i inny gracz (lub znacznik Septimy) wybierzecie tę samą Akcję. Aktywujesz Bonus za Dopasowanie, ale +1 Podejrzenie.</LinkedText></dd>
          </div>
          <div>
            <dt className="display text-amber-200 text-xs tracking-widest">SKŁADNIKI KSIĘŻYCOWE</dt>
            <dd className="text-amber-50/85 mt-1"><LinkedText>To Składniki znajdujące się obok aktualnego pola znacznika Fazy Księżyca. W tej fazie są potężniejsze — zbierając wszystkie przylegające Składniki Księżycowe na sąsiednim polu, dostajesz 1 z puli.</LinkedText></dd>
          </div>
          <div>
            <dt className="display text-amber-200 text-xs tracking-widest">KRYSZTAŁY</dt>
            <dd className="text-amber-50/85 mt-1"><LinkedText>Mogą zastąpić dowolny Składnik, gdy musisz go WYDAĆ lub spełnić cel. NIE wchodzą za Składnik, gdy go ZDOBYWASZ.</LinkedText></dd>
          </div>
          <div>
            <dt className="display text-amber-200 text-xs tracking-widest">ZAKLĘCIE POMYŚLNOŚCI</dt>
            <dd className="text-amber-50/85 mt-1"><LinkedText>Odrzuć, by przerzucić Kość Łowcy. Niewykorzystane: 2 pkt Wiedzy każde na koniec gry.</LinkedText></dd>
          </div>
          <div>
            <dt className="display text-amber-200 text-xs tracking-widest">PODEJRZENIE</dt>
            <dd className="text-amber-50/85 mt-1"><LinkedText>Start: 2. Zakres: −1 do góry. Im wyżej, tym gorzej. Na szczycie → Łowcy wychodzą ci naprzeciw (str. 12 instrukcji). Proces końcowy: każda linia Wściekłego Mieszkańca poniżej znacznika = 1 Wściekły w Tłumie.</LinkedText></dd>
          </div>
        </dl>
      </RuleCard>
    </div>
  );
}

// ============ VISUAL GLOSSARY ============

function ElementsGlossary() {
  return (
    <div className="parchment rounded-lg overflow-hidden">
      <div className="p-4 border-b gold-border bg-amber-900/10">
        <h2 className="display tracking-widest text-amber-200 text-sm">ELEMENTY GRY</h2>
        <p className="text-xs text-amber-200/60 italic mt-1 body-serif">
          Jak rozpoznać fizyczne komponenty na stole
        </p>
      </div>

      <GlossarySection title="SKŁADNIKI" subtitle="80 pentagonalnych żetonów (po 16 każdego rodzaju)">
        <div className="grid grid-cols-5 gap-2">
          {INGREDIENTS_GLOSSARY.map((g) => (
            <div key={g.type} className="flex flex-col items-center gap-1">
              <IngredientToken type={g.type} size={44} />
              <span className="text-[10px] display text-amber-200 text-center">{g.name}</span>
            </div>
          ))}
        </div>
        <p className="text-sm body-serif text-amber-100/65 italic mt-3">
          Składniki Księżycowe to te, które leżą aktualnie obok znacznika Fazy Księżyca — zmieniają się co fazę.
        </p>
      </GlossarySection>

      <GlossarySection title="ŻETONY CHORYCH" subtitle="6 pentagonów z flagą (żółta lub niebieska)">
        <div className="grid grid-cols-3 gap-2">
          {SICK_GLOSSARY.map((s) => (
            <div key={s.type} className="flex flex-col items-center gap-1 text-center">
              <SickToken type={s.type} flag={s.flag} size={48} />
              <span className="text-[10px] display text-amber-200">{s.name}</span>
            </div>
          ))}
        </div>
        <p className="text-sm body-serif text-amber-100/65 italic mt-3">
          Flaga określa, na którym obszarze Miasta Chory leży. Typ Chorego mówi, jaki Środek Leczniczy potrzebujesz.
        </p>
      </GlossarySection>

      <GlossarySection title="ELIKSIRY" subtitle="Małe buteleczki z korkiem">
        <div className="grid grid-cols-4 gap-2">
          {ELIXIRS.slice(0, 6).map((e) => (
            <div key={e.icon} className="flex flex-col items-center gap-1 text-center">
              <ElixirBottle type={e.icon} size={40} />
              <span className="text-[9px] display text-amber-200 leading-tight">{e.name.replace("Środek na ", "").replace("Eliksir ", "")}</span>
            </div>
          ))}
        </div>
        <p className="text-sm body-serif text-amber-100/65 italic mt-3">
          Lecznicze mają znak „+" (3 rodzaje). Użytkowe mają unikalny symbol i kolor — pełnią różne funkcje.
        </p>
      </GlossarySection>

      <GlossarySection title="KRYSZTAŁY I PUNKTY WIEDZY">
        <div className="flex items-center gap-4 flex-wrap">
          <div className="flex flex-col items-center gap-1">
            <CrystalToken size={44} />
            <span className="text-[10px] display text-amber-200">Kryształ</span>
            <span className="text-[9px] text-amber-200/60 italic">różowy</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <KnowledgeStar value={1} size={44} />
            <span className="text-[10px] display text-amber-200">Wiedza 1</span>
            <span className="text-[9px] text-amber-200/60 italic">brąz</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <KnowledgeStar value={5} size={44} />
            <span className="text-[10px] display text-amber-200">Wiedza 5</span>
            <span className="text-[9px] text-amber-200/60 italic">srebro</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <KnowledgeStar value={10} size={44} />
            <span className="text-[10px] display text-amber-200">Wiedza 10</span>
            <span className="text-[9px] text-amber-200/60 italic">złoto</span>
          </div>
        </div>
      </GlossarySection>

      <GlossarySection title="MIESZKAŃCY I POSTACIE" subtitle="Drewniane pionki">
        <div className="flex items-center gap-4 flex-wrap">
          <div className="flex flex-col items-center gap-1">
            <MeepleFigure variant="rabid" size={44} />
            <span className="text-[10px] display text-amber-200">Wściekły</span>
            <span className="text-[9px] text-amber-200/60 italic">czerwony</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <MeepleFigure variant="loyal" playerColor="#4d7a5c" size={44} />
            <span className="text-[10px] display text-amber-200">Lojalny</span>
            <span className="text-[9px] text-amber-200/60 italic">kolor gracza</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <LeaderFigure color="#4d7a5c" size={44} />
            <span className="text-[10px] display text-amber-200">Lider</span>
            <span className="text-[9px] text-amber-200/60 italic">twój pion</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <HunterFigure size={44} />
            <span className="text-[10px] display text-amber-200">Łowca</span>
            <span className="text-[9px] text-amber-200/60 italic">bordowy</span>
          </div>
        </div>
        <p className="text-sm body-serif text-amber-100/65 italic mt-3">
          Wściekli Mieszkańcy lądują w Tłumie gdy rośnie Podejrzenie. Twoi Lojalni bronią cię w Procesie.
        </p>
      </GlossarySection>

      <GlossarySection title="POZOSTAŁE ELEMENTY">
        <div className="grid grid-cols-4 gap-3">
          <div className="flex flex-col items-center gap-1 text-center">
            <CharmToken size={40} />
            <span className="text-[10px] display text-amber-200 leading-tight">Zaklęcie Pomyślności</span>
          </div>
          <div className="flex flex-col items-center gap-1 text-center">
            <WitchTile size={40} />
            <span className="text-[10px] display text-amber-200 leading-tight">Kafel Wiedźmy</span>
          </div>
          <div className="flex flex-col items-center gap-1 text-center">
            <SeasonMarker size={40} />
            <span className="text-[10px] display text-amber-200 leading-tight">Znacznik Pory Roku</span>
            <span className="text-[9px] text-amber-200/60 italic">złoty</span>
          </div>
          <div className="flex flex-col items-center gap-1 text-center">
            <MoonMarker size={40} />
            <span className="text-[10px] display text-amber-200 leading-tight">Faza Księżyca</span>
            <span className="text-[9px] text-amber-200/60 italic">niebieski</span>
          </div>
          <div className="flex flex-col items-center gap-1 text-center">
            <ProcessBag size={40} />
            <span className="text-[10px] display text-amber-200 leading-tight">Worek Procesu</span>
          </div>
          <div className="flex flex-col items-center gap-1 text-center">
            <HunterDie size={40} />
            <span className="text-[10px] display text-amber-200 leading-tight">Kość Łowcy</span>
          </div>
          <div className="flex flex-col items-center gap-1 text-center">
            <ActionCard size={40} />
            <span className="text-[10px] display text-amber-200 leading-tight">Karta Akcji</span>
          </div>
          <div className="flex flex-col items-center gap-1 text-center">
            <MeepleFigure variant="loyal" playerColor="#c9a961" size={40} />
            <span className="text-[10px] display text-amber-200 leading-tight">Znacznik Akcji Septimy</span>
          </div>
        </div>
      </GlossarySection>
    </div>
  );
}

function GlossarySection({ title, subtitle, children }) {
  return (
    <div className="p-4 border-b gold-border last:border-b-0">
      <div className="mb-3">
        <h3 className="display tracking-widest text-amber-300 text-xs">{title}</h3>
        {subtitle && (
          <p className="text-[10px] text-amber-200/50 italic body-serif mt-0.5">{subtitle}</p>
        )}
      </div>
      {children}
    </div>
  );
}

function RuleCard({ title, Icon, children }) {
  return (
    <div className="parchment rounded-lg p-4">
      <div className="flex items-center gap-2 mb-3 pb-2 border-b gold-border">
        <Icon className="text-amber-300" size={18} strokeWidth={1.5} />
        <h2 className="display tracking-widest text-amber-200 text-sm">
          {title}
        </h2>
      </div>
      {children}
    </div>
  );
}

// ============ SCORE CALCULATOR ============

const PLAYER_PRESETS = [
  { id: "green", name: "Zielony", color: "#3d7044" },
  { id: "orange", name: "Pomarańczowy", color: "#c87a28" },
  { id: "purple", name: "Fioletowy", color: "#6a3a80" },
  { id: "grey", name: "Szary", color: "#6a6a70" },
];

const BLANK_PLAYER = {
  label: "",
  color: "green",
  wiedza: 0,
  goals: 0,
  niewidomy: 0,
  sparalizowany: 0,
  zainfekowany: 0,
  charms: 0,
  elixirs: 0,
  ingredients: 0,
  witches: 2, // dla tiebreakera
  omenSabat: 0, // bonus z Sabatu Czarownic (dodatek Omeny)
};

function calculatePlayerScore(p) {
  const tracks = [p.niewidomy, p.sparalizowany, p.zainfekowany].map(Number);
  const minTrack = Math.min(...tracks);
  const trackBonus = minTrack * 6;
  const trackTotals = tracks.reduce((a, b) => a + b, 0);
  const total =
    Number(p.wiedza || 0) +
    Number(p.goals || 0) +
    trackTotals +
    trackBonus +
    Number(p.charms || 0) * 2 +
    Number(p.elixirs || 0) +
    Number(p.ingredients || 0) +
    Number(p.omenSabat || 0);
  return {
    total,
    breakdown: {
      wiedza: Number(p.wiedza || 0),
      goals: Number(p.goals || 0),
      tracks: trackTotals,
      trackBonus,
      charms: Number(p.charms || 0) * 2,
      elixirs: Number(p.elixirs || 0),
      ingredients: Number(p.ingredients || 0),
      omenSabat: Number(p.omenSabat || 0),
    },
  };
}

function ScoreCalculator({ players: playerCount, variant, expansions = {}, scoring, setScoring, onBack }) {
  const numPlayers = playerCount === "solo" ? 1 : playerCount;
  const playerKeys = Array.from({ length: numPlayers }, (_, i) => `p${i + 1}`);

  // Inicjalizacja brakujących graczy
  useEffect(() => {
    const next = { ...scoring };
    let changed = false;
    playerKeys.forEach((k, i) => {
      if (!next[k]) {
        next[k] = {
          ...BLANK_PLAYER,
          color: PLAYER_PRESETS[i % PLAYER_PRESETS.length].id,
          label: PLAYER_PRESETS[i % PLAYER_PRESETS.length].name,
        };
        changed = true;
      }
    });
    // usuń nadmiarowych
    Object.keys(next).forEach((k) => {
      if (!playerKeys.includes(k)) {
        delete next[k];
        changed = true;
      }
    });
    if (changed) setScoring(next);
  }, [numPlayers]); // eslint-disable-line

  const updatePlayer = (key, field, value) => {
    setScoring((prev) => ({
      ...prev,
      [key]: { ...(prev[key] || BLANK_PLAYER), [field]: value },
    }));
  };

  const updatePlayerFields = (key, fields) => {
    setScoring((prev) => ({
      ...prev,
      [key]: { ...(prev[key] || BLANK_PLAYER), ...fields },
    }));
  };

  const scores = playerKeys.map((k) => ({
    key: k,
    player: scoring[k] || BLANK_PLAYER,
    ...calculatePlayerScore(scoring[k] || BLANK_PLAYER),
  }));

  // Ranking z tiebreakerem (max → wiedźmy)
  const ranked = [...scores].sort((a, b) => {
    if (b.total !== a.total) return b.total - a.total;
    return (b.player.witches || 0) - (a.player.witches || 0);
  });
  const winnerTotal = ranked[0]?.total;
  const winnerWitches = ranked[0]?.player.witches;

  const reset = () => {
    if (confirm("Wyzerować wszystkie pola kalkulatora?")) {
      setScoring({});
    }
  };

  return (
    <div className="space-y-4 pt-4">
      <div className="flex items-center justify-between">
        <button
          onClick={onBack}
          className="flex items-center gap-1 text-amber-200/60 text-sm display tracking-widest"
        >
          <ChevronLeft size={16} /> WSTECZ
        </button>
        <button
          onClick={reset}
          className="text-xs text-amber-200/50 hover:text-amber-200 flex items-center gap-1"
        >
          <RotateCcw size={12} /> WYZERUJ
        </button>
      </div>

      <div className="parchment rounded-lg p-5 text-center">
        <Trophy className="text-amber-300 mx-auto mb-2" size={28} strokeWidth={1.5} />
        <h2 className="display text-xl text-amber-100 mb-1">Punktacja końcowa</h2>
        <p className="text-sm body-serif text-amber-100/70 italic">
          Wpisz końcowe wartości każdego gracza — wynik przelicza się na bieżąco.
        </p>
      </div>

      {scores.map(({ key, player, total, breakdown }, idx) => {
        const preset = PLAYER_PRESETS.find((p) => p.id === player.color) || PLAYER_PRESETS[0];
        const isWinner = total === winnerTotal && total > 0 && player.witches === winnerWitches;
        return (
          <div key={key} className={`parchment rounded-lg overflow-hidden ${isWinner ? "step-glow" : ""}`}>
            <div
              className="p-3 flex items-center justify-between border-b gold-border"
              style={{ background: `linear-gradient(90deg, ${preset.color}33, transparent)` }}
            >
              <div className="flex items-center gap-3 flex-1">
                <div
                  className="w-8 h-8 rounded-full flex-shrink-0 border-2"
                  style={{ background: preset.color, borderColor: "#c9a961" }}
                />
                <input
                  type="text"
                  value={player.label}
                  onChange={(e) => updatePlayer(key, "label", e.target.value)}
                  placeholder={`Gracz ${idx + 1}`}
                  className="bg-transparent display text-amber-100 text-lg tracking-wider focus:outline-none focus:border-b border-amber-500/40 w-full"
                />
              </div>
              <div className="text-right flex-shrink-0">
                {isWinner && (
                  <div className="text-[9px] display tracking-widest text-amber-300 mb-0.5">
                    ZWYCIĘZCA
                  </div>
                )}
                <div className="display text-2xl text-amber-200">{total}</div>
                <div className="text-[9px] display tracking-widest text-amber-200/50">PKT WIEDZY</div>
              </div>
            </div>

            {/* Wybór koloru */}
            <div className="px-3 pt-3 pb-1 flex gap-2 flex-wrap">
              {PLAYER_PRESETS.map((p) => (
                <button
                  key={p.id}
                  onClick={() => {
                    const shouldRename =
                      !player.label ||
                      PLAYER_PRESETS.some((x) => x.name === player.label);
                    if (shouldRename) {
                      updatePlayerFields(key, { color: p.id, label: p.name });
                    } else {
                      updatePlayer(key, "color", p.id);
                    }
                  }}
                  className={`w-8 h-8 rounded-full border-2 transition-all ${
                    player.color === p.id ? "scale-110 border-amber-300" : "border-amber-900/50 opacity-60"
                  }`}
                  style={{ background: p.color }}
                  title={p.name}
                />
              ))}
            </div>

            <div className="p-3 space-y-3">
              <ScoreInput
                label="Wiedza zdobyta w grze"
                hint="Suma punktów Wiedzy zebranych w trakcie rozgrywki"
                value={player.wiedza}
                onChange={(v) => updatePlayer(key, "wiedza", v)}
                icon={<KnowledgeStar value={5} size={28} />}
              />
              <ScoreInput
                label="Cele z Księgi Przepowiedni"
                hint="Suma punktów ze spełnionych celów (10/10/15/20 na karcie)"
                value={player.goals}
                onChange={(v) => updatePlayer(key, "goals", v)}
                icon={<BookOpen className="text-amber-300" size={24} />}
              />

              {/* Tory Chorych */}
              <div className="bg-amber-900/10 rounded-lg p-3 border border-amber-900/30">
                <div className="text-xs display tracking-widest text-amber-200/70 mb-2">
                  TORY CHORYCH — max poziom na każdym
                </div>
                <div className="grid grid-cols-3 gap-2">
                  <TrackInput
                    label="Niewidomy"
                    icon={<SickToken type="niewidomy" flag="yellow" size={32} />}
                    value={player.niewidomy}
                    onChange={(v) => updatePlayer(key, "niewidomy", v)}
                  />
                  <TrackInput
                    label="Sparaliż."
                    icon={<SickToken type="sparalizowany" flag="blue" size={32} />}
                    value={player.sparalizowany}
                    onChange={(v) => updatePlayer(key, "sparalizowany", v)}
                  />
                  <TrackInput
                    label="Zainfek."
                    icon={<SickToken type="zainfekowany" flag="yellow" size={32} />}
                    value={player.zainfekowany}
                    onChange={(v) => updatePlayer(key, "zainfekowany", v)}
                  />
                </div>
                {breakdown.trackBonus > 0 && (
                  <p className="text-xs body-serif text-emerald-300/80 italic mt-2">
                    + {breakdown.trackBonus} pkt za {Math.min(player.niewidomy, player.sparalizowany, player.zainfekowany)} poziom na wszystkich 3 torach (×6)
                  </p>
                )}
              </div>

              <ScoreInput
                label="Niewykorzystane Zaklęcia"
                hint="2 punkty każde"
                value={player.charms}
                onChange={(v) => updatePlayer(key, "charms", v)}
                icon={<CharmToken size={28} />}
                multiplier="×2"
              />
              <ScoreInput
                label="Niewykorzystane Eliksiry"
                hint="1 punkt każdy"
                value={player.elixirs}
                onChange={(v) => updatePlayer(key, "elixirs", v)}
                icon={<ElixirBottle type="uspokajajacy" size={28} />}
              />
              <ScoreInput
                label="Pozostałe Składniki i Kryształy"
                hint="1 punkt każdy (dowolna kombinacja)"
                value={player.ingredients}
                onChange={(v) => updatePlayer(key, "ingredients", v)}
                icon={<IngredientToken type="ziola" size={28} />}
              />

              {variant === "full" && expansions.omens && (
                <ScoreInput
                  label="Sabat Czarownic (Omen)"
                  hint="Bonus z karty Omenu Sabat Czarownic (jeśli w tej Porze Roku)"
                  value={player.omenSabat}
                  onChange={(v) => updatePlayer(key, "omenSabat", v)}
                  icon={<OmenCard variant="positive" size={28} />}
                />
              )}

              <div className="pt-2 border-t gold-border">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs display tracking-widest text-amber-200/70">
                    WIEDŹMY W ZGROMADZENIU
                  </span>
                  <span className="text-[10px] text-amber-200/50 italic body-serif">
                    tiebreaker
                  </span>
                </div>
                <div className="flex gap-1">
                  {[0, 1, 2, 3, 4].map((n) => (
                    <button
                      key={n}
                      onClick={() => updatePlayer(key, "witches", n)}
                      className={`flex-1 py-2 rounded display text-sm transition-all ${
                        player.witches === n
                          ? "bg-amber-500 text-[#0d0a1f]"
                          : "bg-amber-900/20 text-amber-200/50"
                      }`}
                    >
                      {n}
                    </button>
                  ))}
                </div>
              </div>

              {/* Podział punktów */}
              <details className="pt-2 border-t gold-border">
                <summary className="text-xs display tracking-widest text-amber-200/70 cursor-pointer py-1">
                  PODZIAŁ PUNKTÓW ▾
                </summary>
                <div className="mt-2 space-y-1 text-sm body-serif text-amber-50/80">
                  <BreakdownRow label="Wiedza zdobyta" value={breakdown.wiedza} />
                  <BreakdownRow label="Księga Przepowiedni" value={breakdown.goals} />
                  <BreakdownRow label="Tory Chorych (suma)" value={breakdown.tracks} />
                  {breakdown.trackBonus > 0 && <BreakdownRow label="Bonus za wszystkie 3 tory" value={breakdown.trackBonus} accent />}
                  <BreakdownRow label="Zaklęcia (×2)" value={breakdown.charms} />
                  <BreakdownRow label="Eliksiry" value={breakdown.elixirs} />
                  <BreakdownRow label="Składniki + Kryształy" value={breakdown.ingredients} />
                  {breakdown.omenSabat > 0 && <BreakdownRow label="Omen: Sabat" value={breakdown.omenSabat} />}
                  <BreakdownRow label="SUMA" value={total} bold />
                </div>
              </details>
            </div>
          </div>
        );
      })}

      {/* Podsumowanie zwycięzcy */}
      {numPlayers > 1 && ranked.length > 0 && ranked[0].total > 0 && (
        <div className="parchment rounded-lg p-5 step-glow text-center">
          <Crown className="text-amber-300 mx-auto mb-2" size={32} strokeWidth={1.5} />
          <div className="text-xs display tracking-widest text-amber-200/60 mb-1">
            NOWA SEPTIMA
          </div>
          <h3 className="display text-2xl text-amber-100 mb-2">
            {ranked[0].player.label || "Gracz 1"}
          </h3>
          <div className="display text-3xl text-amber-200 mb-3">
            {ranked[0].total} <span className="text-sm text-amber-200/60">pkt</span>
          </div>
          {ranked.length > 1 && ranked[0].total === ranked[1].total && ranked[0].player.witches === ranked[1].player.witches && (
            <p className="text-xs body-serif italic text-amber-300/80">
              Remis — gracze dzielą tytuł Septimy!
            </p>
          )}
          {ranked.length > 1 && ranked[0].total === ranked[1].total && ranked[0].player.witches !== ranked[1].player.witches && (
            <p className="text-xs body-serif italic text-amber-200/60">
              Remis w punktach — decyduje liczba Wiedźm ({ranked[0].player.witches})
            </p>
          )}
          <div className="mt-4 pt-4 border-t gold-border space-y-1">
            {ranked.slice(1).map((r, i) => (
              <div key={r.key} className="flex justify-between text-sm body-serif text-amber-100/70">
                <span>{i + 2}. {r.player.label || `Gracz ${i + 2}`}</span>
                <span className="display text-amber-200/80">{r.total} pkt</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function ScoreInput({ label, hint, value, onChange, icon, multiplier }) {
  const num = Number(value || 0);
  return (
    <div className="flex items-center gap-3">
      <div className="flex-shrink-0">{icon}</div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-1 flex-wrap">
          <span className="display text-sm text-amber-100">{label}</span>
          {multiplier && (
            <span className="text-[10px] text-amber-300/70 display tracking-wider">{multiplier}</span>
          )}
        </div>
        {hint && <div className="text-xs body-serif text-amber-100/50 italic truncate">{hint}</div>}
      </div>
      <div className="flex items-center gap-1 flex-shrink-0">
        <button
          onClick={() => onChange(Math.max(0, num - 1))}
          className="w-8 h-8 rounded border gold-border text-amber-200 display hover:bg-amber-500/10"
        >
          −
        </button>
        <input
          type="number"
          inputMode="numeric"
          value={value || 0}
          onChange={(e) => onChange(Math.max(0, parseInt(e.target.value) || 0))}
          className="w-12 h-8 text-center bg-amber-900/20 border gold-border rounded display text-amber-100 focus:outline-none focus:bg-amber-500/10"
        />
        <button
          onClick={() => onChange(num + 1)}
          className="w-8 h-8 rounded border gold-border text-amber-200 display hover:bg-amber-500/10"
        >
          +
        </button>
      </div>
    </div>
  );
}

function TrackInput({ label, icon, value, onChange }) {
  return (
    <div className="flex flex-col items-center gap-1">
      <div className="flex-shrink-0">{icon}</div>
      <span className="text-[10px] display text-amber-200 tracking-wider">{label}</span>
      <div className="flex gap-0.5 flex-wrap justify-center">
        {[0, 1, 2, 3, 4, 5].map((n) => (
          <button
            key={n}
            onClick={() => onChange(n)}
            className={`w-6 h-6 rounded display text-xs transition-all ${
              Number(value) === n
                ? "bg-amber-500 text-[#0d0a1f] font-bold"
                : "bg-amber-900/20 text-amber-200/50"
            }`}
          >
            {n}
          </button>
        ))}
      </div>
    </div>
  );
}

function BreakdownRow({ label, value, bold, accent }) {
  return (
    <div className={`flex justify-between ${bold ? "pt-1 border-t gold-border display text-base text-amber-200" : ""} ${accent ? "text-emerald-300/80" : ""}`}>
      <span>{label}</span>
      <span>{value}</span>
    </div>
  );
}

// ============ ANIMALS REFERENCE ============

function AnimalsRef({ expanded, onToggle }) {
  return (
    <div className="space-y-3">
      <div className="parchment rounded-lg p-4">
        <h2 className="display tracking-widest text-amber-200 text-sm mb-1 flex items-center gap-2">
          ZWIERZĘTA
          <span className="text-[9px] display tracking-wider text-emerald-300 border border-emerald-500/50 rounded px-1.5 py-0.5">DODATEK</span>
        </h2>
        <p className="text-xs text-amber-200/60 italic body-serif">
          W Zwierzęcej Postaci: możesz zagrać tylko 1 z 4 Akcji wymienionych na kaflu. Nie możesz zwiększyć Podejrzenia.
        </p>
      </div>

      {/* Zasady w skrócie */}
      <div className="parchment rounded-lg p-4">
        <h3 className="display tracking-widest text-amber-300 text-xs mb-2">ZASADY ZWIERZĘCEJ POSTACI</h3>
        <ul className="text-sm body-serif text-amber-50/85 space-y-1.5 leading-relaxed">
          <li className="flex gap-2"><span className="text-amber-400">◆</span>Możesz wybrać i zagrać tylko 1 z 4 Akcji wymienionych na kaflu.</li>
          <li className="flex gap-2"><span className="text-amber-400">◆</span>Nie możesz użyć Umiejętności Wiedźmy, na której leży kafel Zwierzęcia.</li>
          <li className="flex gap-2"><span className="text-amber-400">◆</span>Możesz użyć Umiejętności Zwierzęcia, gdy grasz Akcję oznaczoną jako pierwsza z lewej.</li>
          <li className="flex gap-2"><span className="text-amber-400">◆</span>Nie możesz w żaden sposób zwiększyć Podejrzenia.</li>
          <li className="flex gap-2"><span className="text-amber-400">◆</span>Jeśli się nie Dopasujesz → zmniejsz Podejrzenie o 1. Jeśli Dopasujesz się → nie zwiększaj Podejrzenia.</li>
          <li className="flex gap-2"><span className="text-amber-400">◆</span>Na koniec tury możesz wrócić do Ludzkiej Postaci (zdjąć kafel Zwierzęcia, wymienić pion).</li>
          <li className="flex gap-2"><span className="text-amber-400">◆</span>W Zwierzęcej Postaci ZAWSZE pomijasz 4. krok Końca Pory Roku (nie bierzesz odrzuconych kart na rękę — tylko Zmiana Kształtu je odzyskuje).</li>
        </ul>
      </div>

      {/* Grupowanie po kolorach */}
      {["green", "orange", "purple", "grey"].map((color) => {
        const colorAnimals = ANIMALS.filter((a) => a.color === color);
        const colorName = colorAnimals[0]?.playerColor;
        return (
          <div key={color} className="space-y-2">
            <div className="text-xs display tracking-widest text-amber-200/60 pl-2 flex items-center gap-2">
              <div
                className="w-3 h-3 rounded-full border gold-border"
                style={{ background: ANIMAL_COLORS[color] }}
              />
              {colorName?.toUpperCase()}
            </div>
            {colorAnimals.map((a) => {
              const i = ANIMALS.indexOf(a);
              const isOpen = expanded === i;
              return (
                <button
                  key={a.type}
                  onClick={() => onToggle(i)}
                  className="parchment rounded-lg p-3 w-full text-left"
                >
                  <div className="flex items-center gap-3">
                    <AnimalIcon type={a.type} size={40} color={ANIMAL_COLORS[color]} />
                    <div className="flex-1">
                      <h3 className="display text-amber-100 text-base">{a.name}</h3>
                      <p className="text-xs body-serif text-amber-200/60 italic">
                        Akcje: {a.actions.join(" · ")}
                      </p>
                    </div>
                    <ChevronRight
                      className={`text-amber-200/40 transition-transform ${isOpen ? "rotate-90" : ""}`}
                      size={16}
                    />
                  </div>
                  {isOpen && (
                    <div className="mt-3 pt-3 border-t gold-border space-y-2">
                      <div>
                        <span className="display text-xs tracking-widest text-emerald-300">
                          UMIEJĘTNOŚĆ ({a.triggerAction.toUpperCase()})
                        </span>
                        <p className="text-base body-serif text-amber-50/90 mt-1">
                          <LinkedText>{a.ability}</LinkedText>
                        </p>
                        <p className="text-xs body-serif italic text-amber-200/60 mt-1">
                          Aktywna tylko gdy grasz pierwszą Akcję z kafla ({a.actions[0]}).
                        </p>
                      </div>
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        );
      })}
    </div>
  );
}

// ============ OMENS REFERENCE ============

function OmensRef({ expanded, onToggle, players }) {
  const threshold = getOmenThreshold(players);
  return (
    <div className="space-y-3">
      <div className="parchment rounded-lg p-4">
        <h2 className="display tracking-widest text-amber-200 text-sm mb-1 flex items-center gap-2">
          OMENY
          <span className="text-[9px] display tracking-wider text-emerald-300 border border-emerald-500/50 rounded px-1.5 py-0.5">DODATEK</span>
        </h2>
        <p className="text-xs text-amber-200/60 italic body-serif">
          W Jesieni brak Omenu. Od Zimy — aktywny 1 Omen na Porę Roku. Nowy Omen pojawia się w ostatnim kroku Końca Pory Roku.
        </p>
      </div>

      {/* Zasady w skrócie */}
      <div className="parchment rounded-lg p-4">
        <h3 className="display tracking-widest text-amber-300 text-xs mb-2">WYBÓR POŁOWY OMENU</h3>
        <p className="text-sm body-serif text-amber-50/85 leading-relaxed">
          Na koniec Pory Roku zsumuj Podejrzenia wszystkich graczy. Próg dla negatywnego efektu: <strong className="text-amber-200">{threshold}</strong> (gra na {players === "solo" ? "Solo" : players + " graczy"}).
        </p>
        <ul className="text-sm body-serif text-amber-50/85 space-y-1 mt-2 leading-relaxed">
          <li className="flex gap-2"><span className="text-emerald-400">◆</span>Poniżej progu → pozytywna (jasna) połowa — efekt <em>opcjonalny</em> dla wszystkich.</li>
          <li className="flex gap-2"><span className="text-red-400">◆</span>Od progu w górę → negatywna (ciemna) połowa — efekt <em>obowiązkowy</em> dla wszystkich.</li>
          <li className="flex gap-2"><span className="text-amber-400">◆</span>Sabat Czarownic (ostatni na spodzie talii) aktywuje się w pierwszym kroku punktowania końcowego.</li>
        </ul>
      </div>

      {OMENS.map((o, i) => {
        const isOpen = expanded === i;
        return (
          <button
            key={o.id}
            onClick={() => onToggle(i)}
            className="parchment rounded-lg p-3 w-full text-left"
          >
            <div className="flex items-center gap-3">
              <OmenCard variant="neutral" size={40} />
              <div className="flex-1 min-w-0">
                <div className="flex gap-2 flex-wrap items-center">
                  <span className="display text-emerald-300 text-sm truncate">{o.positiveName}</span>
                  <span className="text-amber-200/40 text-xs">/</span>
                  <span className="display text-red-300 text-sm truncate">{o.negativeName}</span>
                </div>
                {!isOpen && (
                  <p className="text-xs body-serif text-amber-100/60 italic mt-0.5">
                    Dotknij, by zobaczyć obie strony
                  </p>
                )}
              </div>
              <ChevronRight
                className={`text-amber-200/40 transition-transform ${isOpen ? "rotate-90" : ""}`}
                size={16}
              />
            </div>
            {isOpen && (
              <div className="mt-3 pt-3 border-t gold-border space-y-3">
                <div className="flex gap-2">
                  <OmenCard variant="positive" size={44} />
                  <div className="flex-1">
                    <div className="display text-xs tracking-widest text-emerald-300">POZYTYWNY</div>
                    <div className="display text-amber-100 text-sm mt-0.5">{o.positiveName}</div>
                    <p className="text-base body-serif text-amber-50/85 mt-1 leading-relaxed">
                      <LinkedText>{o.positiveEffect}</LinkedText>
                    </p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <OmenCard variant="negative" size={44} />
                  <div className="flex-1">
                    <div className="display text-xs tracking-widest text-red-300">NEGATYWNY</div>
                    <div className="display text-amber-100 text-sm mt-0.5">{o.negativeName}</div>
                    <p className="text-base body-serif text-amber-50/85 mt-1 leading-relaxed">
                      <LinkedText>{o.negativeEffect}</LinkedText>
                    </p>
                  </div>
                </div>
              </div>
            )}
          </button>
        );
      })}
    </div>
  );
}
