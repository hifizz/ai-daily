import React from "react";

export type StatusBadgeStatus = "ok" | "warn" | "error";

export interface StatusBadgeProps {
  label: string;
  status: StatusBadgeStatus;
}

const STATUS_COLORS: Record<
  StatusBadgeStatus,
  { background: string; text: string }
> = {
  ok: { background: "#e6f4ea", text: "#137333" },
  warn: { background: "#fef7e0", text: "#b06000" },
  error: { background: "#fce8e6", text: "#c5221f" },
};

export function StatusBadge({ label, status }: StatusBadgeProps) {
  const colors = STATUS_COLORS[status];

  return (
    <span
      style={{
        display: "inline-block",
        padding: "2px 8px",
        borderRadius: 12,
        fontSize: 12,
        fontWeight: 500,
        lineHeight: "18px",
        backgroundColor: colors.background,
        color: colors.text,
      }}
    >
      {label}
    </span>
  );
}

export default StatusBadge;
