const iconMeta: Record<string, { label: string; bg: string; fg: string }> = {
  nextjs: { label: "NX", bg: "#111417", fg: "#FFFFFF" },
  react: { label: "Re", bg: "#163340", fg: "#61DAFB" },
  reactnative: { label: "RN", bg: "#0E2F44", fg: "#5CD5F7" },
  typescript: { label: "TS", bg: "#3178C6", fg: "#FFFFFF" },
  javascript: { label: "JS", bg: "#F7DF1E", fg: "#121417" },
  html: { label: "H5", bg: "#E34F26", fg: "#FFFFFF" },
  css: { label: "C3", bg: "#1572B6", fg: "#FFFFFF" },
  angular: { label: "Ng", bg: "#DD0031", fg: "#FFFFFF" },
  tanstack: { label: "TQ", bg: "#FF4154", fg: "#FFFFFF" },
  joi: { label: "Jo", bg: "#1B3A4B", fg: "#7CE0F9" },
  deepgram: { label: "DG", bg: "#101417", fg: "#13EF93" },
  firebase: { label: "Fb", bg: "#2B2111", fg: "#FFCA28" },
  tailwindcss: { label: "TW", bg: "#0B3A4A", fg: "#38BDF8" },
  redux: { label: "Rx", bg: "#312E5E", fg: "#E2E8F0" },
  zustand: { label: "Zu", bg: "#443E38", fg: "#F6E7D8" },
  mui: { label: "MU", bg: "#007FFF", fg: "#FFFFFF" },
  bootstrap: { label: "BS", bg: "#2B3035", fg: "#E2E8F0" },
  antd: { label: "AD", bg: "#1677FF", fg: "#FFFFFF" },
  nodejs: { label: "Nj", bg: "#1D3B24", fg: "#68A063" },
  nestjs: { label: "Ne", bg: "#E0234E", fg: "#FFFFFF" },
  express: { label: "Ex", bg: "#26292E", fg: "#F4F3EF" },
  socketio: { label: "IO", bg: "#121417", fg: "#42B89D" },
  rest: { label: "{ }", bg: "#0F5C4D", fg: "#FFFFFF" },
  shield: { label: "RB", bg: "#1E3A5F", fg: "#FFFFFF" },
  redis: { label: "Rd", bg: "#A41E11", fg: "#FFFFFF" },
  stripe: { label: "St", bg: "#1A2540", fg: "#A5B4FC" },
  postgresql: { label: "Pg", bg: "#336791", fg: "#FFFFFF" },
  mongodb: { label: "Mg", bg: "#123F2B", fg: "#4DB33D" },
  mysql: { label: "My", bg: "#005E86", fg: "#FFFFFF" },
  prisma: { label: "Pr", bg: "#12344D", fg: "#FFFFFF" },
  typeorm: { label: "TO", bg: "#C81E1E", fg: "#FFFFFF" },
  sequelize: { label: "Sq", bg: "#2F75B5", fg: "#FFFFFF" },
  aws: { label: "AW", bg: "#232F3E", fg: "#FF9900" },
  hostinger: { label: "Ho", bg: "#212529", fg: "#42B89D" },
  hetzner: { label: "Hz", bg: "#D50C2D", fg: "#FFFFFF" },
  nginx: { label: "Nx", bg: "#009639", fg: "#FFFFFF" },
  linux: { label: "Ub", bg: "#E95420", fg: "#FFFFFF" },
  gitlab: { label: "GL", bg: "#FC6D26", fg: "#FFFFFF" },
  github: { label: "GH", bg: "#181717", fg: "#FFFFFF" },
  git: { label: "Gt", bg: "#F05032", fg: "#FFFFFF" },
  postman: { label: "Pm", bg: "#FF6C37", fg: "#FFFFFF" },
  atlassian: { label: "At", bg: "#0052CC", fg: "#FFFFFF" },
  jest: { label: "Jt", bg: "#99424F", fg: "#FFFFFF" },
  calendar: { label: "GC", bg: "#1A73E8", fg: "#FFFFFF" },
  mcp: { label: "MC", bg: "#0F5C4D", fg: "#E6F2EF" },
  ai: { label: "AI", bg: "#101417", fg: "#42B89D" },
};

interface TechIconProps {
  icon: string;
}

export function TechIcon({ icon }: TechIconProps) {
  const meta = iconMeta[icon] ?? { label: "•", bg: "#121417", fg: "#FFFFFF" };
  return (
    <span
      className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg font-mono text-[11px] font-medium tracking-tight"
      style={{ backgroundColor: meta.bg, color: meta.fg }}
      aria-hidden="true"
    >
      {meta.label}
    </span>
  );
}
