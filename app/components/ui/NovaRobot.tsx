"use client";

import { useId, type CSSProperties } from "react";

export type NovaRobotState = "idle" | "listening" | "thinking" | "speaking";

interface NovaRobotProps {
  state?: NovaRobotState;
  /** Pixel size of the square robot. */
  size?: number;
  /** Microphone level 0..1, used while listening. */
  level?: number;
  /** Set when the robot sits next to text that already names Nova. */
  decorative?: boolean;
  className?: string;
}

/**
 * Nova, SupraCloud's assistant ("Sprout" design). One inline SVG used for the
 * launcher, the chat header and the voice screen. Styles live in globals.css
 * under ".nova-c"; prefers-reduced-motion switches every animation off.
 */
export function NovaRobot({
  state = "idle",
  size = 48,
  level = 0,
  decorative = false,
  className = "",
}: NovaRobotProps) {
  const uid = useId().replace(/:/g, "");
  const id = (name: string) => `nova-${name}-${uid}`;
  const style = { width: size, height: size, "--level": Math.max(0, Math.min(1, level)) } as CSSProperties;

  return (
    <span
      className={`nova-c ${className}`}
      data-state={state}
      data-size={size <= 32 ? "xs" : undefined}
      style={style}
    >
      <svg
        viewBox="0 0 120 120"
        {...(decorative
          ? { "aria-hidden": true, focusable: "false" }
          : { role: "img", "aria-label": `Nova, SupraCloud assistant (${state})` })}
      >
        <defs>
          <linearGradient id={id("shell")} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F6F8FF" /><stop offset=".6" stopColor="#D3DAF3" /><stop offset="1" stopColor="#9AA6D6" /></linearGradient>
          <linearGradient id={id("face")} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#141A3E" /><stop offset="1" stopColor="#050510" /></linearGradient>
          <linearGradient id={id("fin")} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8B5CF6" /><stop offset="1" stopColor="#0070FF" /></linearGradient>
          <radialGradient id={id("eye")} cx=".5" cy=".45"><stop offset="0" stopColor="#E9FFFF" /><stop offset=".45" stopColor="#00F5FF" /><stop offset="1" stopColor="#0090FF" /></radialGradient>
          <filter id={id("glow")} x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="2.2" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
        </defs>
        <ellipse className="c-shadow" cx="60" cy="113" rx="17" ry="3.5" fill="#00F5FF" />
        <g fill="none" stroke="#00F5FF" strokeLinecap="round">
          <path className="c-wave" d="M15 35 Q8 47 15 59" strokeWidth="3" />
          <path className="c-wave c-w2 nv-fine" d="M8 30 Q-1 47 8 64" strokeWidth="2" />
          <path className="c-wave" d="M105 35 Q112 47 105 59" strokeWidth="3" />
          <path className="c-wave c-w2 nv-fine" d="M112 30 Q121 47 112 64" strokeWidth="2" />
        </g>
        <g className="c-think nv-fine" fill="#8B5CF6">
          <circle className="c-dot" cx="90" cy="16" r="2.6" /><circle className="c-dot" cx="98" cy="10" r="3.2" /><circle className="c-dot" cx="107" cy="4" r="3.8" />
        </g>
        <g className="c-float">
          <path d="M60 22 C60 14 63 10 69 9" fill="none" stroke="#B9C3E8" strokeWidth="3.5" strokeLinecap="round" />
          <circle className="c-bud" cx="71" cy="8.5" r="5.5" fill="#00F5FF" filter={`url(#${id("glow")})`} />
          <rect x="19" y="38" width="9" height="19" rx="4.5" fill={`url(#${id("fin")})`} />
          <rect x="92" y="38" width="9" height="19" rx="4.5" fill={`url(#${id("fin")})`} />
          <rect x="41" y="75" width="38" height="27" rx="13.5" fill={`url(#${id("shell")})`} />
          <circle className="c-core" cx="60" cy="88" r="5.5" fill="#00F5FF" filter={`url(#${id("glow")})`} />
          <rect x="25" y="20" width="70" height="55" rx="25" fill={`url(#${id("shell")})`} />
          <rect className="nv-fine" x="40" y="23.5" width="26" height="4" rx="2" fill="#FFFFFF" opacity=".8" />
          <rect x="32" y="29" width="56" height="38" rx="18" fill={`url(#${id("face")})`} />
          <g className="c-eyes" filter={`url(#${id("glow")})`}>
            <g className="c-eye"><circle cx="48" cy="46" r="7.5" fill={`url(#${id("eye")})`} /><circle className="nv-fine" cx="50.5" cy="43.5" r="2.3" fill="#fff" /></g>
            <g className="c-eye"><circle cx="72" cy="46" r="7.5" fill={`url(#${id("eye")})`} /><circle className="nv-fine" cx="74.5" cy="43.5" r="2.3" fill="#fff" /></g>
          </g>
          <ellipse className="nv-fine" cx="39.5" cy="57" rx="4" ry="2.4" fill="#8B5CF6" opacity=".7" />
          <ellipse className="nv-fine" cx="80.5" cy="57" rx="4" ry="2.4" fill="#8B5CF6" opacity=".7" />
          <path className="c-smile" d="M54.5 57 Q60 62 65.5 57" fill="none" stroke="#00F5FF" strokeWidth="2.8" strokeLinecap="round" />
          <ellipse className="c-talk" cx="60" cy="59" rx="4.5" ry="3.4" fill="#00F5FF" />
          <ellipse className="c-hand-l" cx="31" cy="88" rx="7" ry="7.5" fill={`url(#${id("shell")})`} stroke="#00F5FF" strokeOpacity=".5" strokeWidth="1.2" />
          <ellipse className="c-hand-r" cx="89" cy="88" rx="7" ry="7.5" fill={`url(#${id("shell")})`} stroke="#00F5FF" strokeOpacity=".5" strokeWidth="1.2" />
        </g>
      </svg>
    </span>
  );
}

export default NovaRobot;
