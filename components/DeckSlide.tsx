"use client";

import type { CSSProperties } from "react";
import type { Product } from "@/lib/products";

const story = [
  { label: "01 / OPENING", title: "Make the signal impossible to miss.", note: "A strong opening gives the audience a reason to lean in." },
  { label: "02 / THE CASE", title: "Turn complexity into a clear point of view.", note: "Give the evidence a structure people can follow." },
  { label: "03 / THE MOMENT", title: "Let the numbers tell a sharper story.", note: "Make performance, movement and opportunity visible." },
  { label: "04 / THE WAY FORWARD", title: "Bring every moving part into alignment.", note: "Close with a direction, decision and next step." },
];

export default function DeckSlide({ deck, slide = 0, compact = false }: { deck: Product; slide?: number; compact?: boolean }) {
  const chapter = story[slide % story.length];
  const style = {
    background: deck.background,
    color: deck.foreground,
    "--dl-accent": deck.accent,
    "--dl-accent-2": deck.accent2,
    "--dl-muted": deck.muted,
    "--dl-font": deck.font,
  } as CSSProperties;

  return (
    <div className={`dl-slide dl-slide-${deck.coverType} ${compact ? "is-compact" : ""} ${slide ? "is-inner-slide" : "is-cover-slide"}`} style={style}>
      <div className="dl-slide-grid" aria-hidden="true"/>
      <div className="dl-slide-top"><span>DECKLUMA / {deck.category.toUpperCase()}</span><span>{String(slide + 1).padStart(2, "0")} — 04</span></div>
      <div className="dl-slide-body">
        <div className="dl-slide-copy">
          <span className="dl-slide-kicker">{slide === 0 ? "A PRESENTATION SYSTEM" : chapter.label}</span>
          <h3>{slide === 0 ? deck.name : chapter.title}</h3>
          <p>{slide === 0 ? deck.description : chapter.note}</p>
          <div className="dl-slide-rule"><i/><i/><i/></div>
        </div>
        <div className="dl-slide-art" aria-hidden="true">
          <div className="dl-art-orbit dl-art-orbit-a"/>
          <div className="dl-art-orbit dl-art-orbit-b"/>
          <div className="dl-art-core"/>
          <div className="dl-art-bars"><i/><i/><i/><i/><i/><i/></div>
          <div className="dl-art-nodes"><i/><i/><i/><i/><i/><i/></div>
          <div className="dl-art-panels"><i/><i/><i/></div>
          <div className="dl-art-label">{deck.coverType.toUpperCase()} / 16:9</div>
        </div>
      </div>
      <div className="dl-slide-bottom"><span>{slide === 0 ? "EDITABLE PRESENTATION CONCEPT" : "STRUCTURE / EVIDENCE / DIRECTION"}</span><b>{deck.slides} SLIDES</b></div>
    </div>
  );
}
