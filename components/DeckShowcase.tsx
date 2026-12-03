"use client";

import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, Pause, Play, RotateCcw } from "lucide-react";
import type { Product } from "@/lib/products";
import DeckSlide from "@/components/DeckSlide";

export default function DeckShowcase({ deck, autoPlay = true, compact = false, showFilmstrip = true }: { deck: Product; autoPlay?: boolean; compact?: boolean; showFilmstrip?: boolean }) {
  const [slide, setSlide] = useState(0);
  const [playing, setPlaying] = useState(autoPlay);
  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => setSlide((current) => (current + 1) % 4), 4200);
    return () => window.clearInterval(timer);
  }, [playing, deck.slug]);
  const go = (value: number) => setSlide((value + 4) % 4);

  return (
    <div className={`dl-showcase ${compact ? "is-compact" : ""}`}>
      <div className="dl-showcase-stage"><DeckSlide deck={deck} slide={slide} compact={compact}/></div>
      <div className="dl-showcase-controls">
        <div className="dl-showcase-control-left">
          <span className="dl-showcase-counter">{String(slide + 1).padStart(2,"0")} <i/> 04</span>
          <span className="dl-showcase-caption">{["COVER COMPOSITION","NARRATIVE STRUCTURE","DATA & METRICS","PROCESS & FLOW"][slide]}</span>
        </div>
        <div className="dl-showcase-control-actions">
          <button type="button" onClick={() => go(0)} aria-label="Replay preview"><RotateCcw size={14}/></button>
          <button type="button" onClick={() => setPlaying((value) => !value)} aria-label={playing ? "Pause preview" : "Play preview"}>{playing ? <Pause size={14}/> : <Play size={14}/>}</button>
          <button type="button" onClick={() => go(slide - 1)} aria-label="Previous slide"><ArrowLeft size={14}/></button>
          <button type="button" onClick={() => go(slide + 1)} aria-label="Next slide"><ArrowRight size={14}/></button>
        </div>
      </div>
      {showFilmstrip && <div className="dl-showcase-filmstrip">
        {["01 / Cover","02 / Narrative","03 / Metrics","04 / Flow"].map((label,index) => (
          <button type="button" key={label} onClick={() => go(index)} className={slide === index ? "is-active" : ""}>
            <span>{String(index + 1).padStart(2,"0")}</span>{label}
          </button>
        ))}
      </div>}
    </div>
  );
}
