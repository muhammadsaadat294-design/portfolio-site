"use client";

import { useRef, useState, type PointerEvent } from "react";
import { Icon } from "./Icon";
import "./workstation.css";

function LightTrails() {
  return (
    <svg className="trails" viewBox="0 0 900 600" fill="none">
      <defs>
        <linearGradient id="spectrum">
          <stop stopColor="#149fff" stopOpacity="0" />
          <stop offset=".22" stopColor="#27dfff" />
          <stop offset=".47" stopColor="#5d52ff" />
          <stop offset=".7" stopColor="#be49ff" />
          <stop offset=".88" stopColor="#ff499c" />
          <stop offset="1" stopColor="#ff8776" stopOpacity="0" />
        </linearGradient>
      </defs>
      <g stroke="url(#spectrum)">
        {Array.from({ length: 26 }, (_, i) => (
          <path key={i} strokeWidth={i % 6 ? 0.75 : 1.8} opacity={i % 6 ? .32 : .72}
            d={`M0 ${320 + i * 7} C190 ${620 - i * 12} 295 ${175 + i * 14} 470 363 S743 ${533 - i * 14} 940 ${90 + i * 7}`} />
        ))}
      </g>
    </svg>
  );
}

function Laptop() {
  return (
    <div className="machine">
      <div className="screen">
        <div className="editor">
          <div className="window"><i /><i /><i /><span>Portfolio.jsx</span></div>
          <pre><code>
            <span><b>import</b> React <b>from</b> <em>&#39;react&#39;</em></span>
            <span> </span>
            <span><b>export default function</b> <strong>Portfolio</strong>() {"{"}</span>
            <span>  <b>return</b> (</span>
            <span>    &lt;<strong>Developer</strong></span>
            <span>      name=<em>&quot;Muhammad Saadat&quot;</em></span>
            <span>      frontend=<em>&quot;React.js&quot;</em></span>
            <span>      backend=<em>&quot;C# &amp; .NET&quot;</em></span>
            <span>    /&gt;</span>
            <span>  )</span>
            <span>{"}"}<i /></span>
          </code></pre>
        </div>
      </div>
      <div className="base">
        <div className="keyboard">
          {[14, 14, 13, 12, 8].map((count, i) => (
            <div key={i}>{Array.from({ length: count }, (_, j) => <i key={j} />)}</div>
          ))}
        </div>
        <div className="trackpad" />
      </div>
    </div>
  );
}

export function Workstation() {
  const scene = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);

  function tilt(event: PointerEvent<HTMLDivElement>) {
    if (paused || event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - .5;
    const y = (event.clientY - rect.top) / rect.height - .5;
    scene.current?.style.setProperty("--turn", `${x * 17}deg`);
    scene.current?.style.setProperty("--lean", `${-y * 11}deg`);
  }

  function reset() {
    scene.current?.style.removeProperty("--turn");
    scene.current?.style.removeProperty("--lean");
  }

  return (
    <div className="illustration" data-paused={paused} onPointerMove={tilt} onPointerLeave={reset}>
      <div aria-hidden="true">
        <LightTrails />
        <div className="space" ref={scene}>
          <div className="float">
            <Laptop />
            <div className="glass atom">
              <svg viewBox="-30 -30 60 60" fill="none" stroke="currentColor" strokeWidth="2.3">
                <circle r="5" fill="currentColor" stroke="none" />
                {[0, 60, 120].map(angle => <ellipse key={angle} rx="28" ry="10.5" transform={`rotate(${angle})`} />)}
              </svg>
            </div>
            <div className="glass dotnet">.NET</div>
            <div className="glass brackets">&lt;/&gt;</div>
          </div>
        </div>
      </div>
      <button className="motion" type="button" aria-label={paused ? "Play animation" : "Pause animation"}
        onClick={() => { reset(); setPaused(!paused); }}>
        <Icon name={paused ? "play" : "pause"} size={17} />
      </button>
    </div>
  );
}
