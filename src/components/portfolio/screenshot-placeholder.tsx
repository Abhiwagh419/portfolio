import type { CSSProperties } from "react";

type ScreenshotPlaceholderProps = {
  label: string;
  /** Base colour of the project; the frame is tinted from it until a real image exists. */
  accent: string;
  /** 0, 1 or 2: picks a different tint so the three frames are not identical. */
  tone?: number;
  imageUrl?: string | null;
  compact?: boolean;
};

export function ScreenshotPlaceholder({
  label,
  accent,
  tone = 0,
  imageUrl = null,
  compact = false,
}: ScreenshotPlaceholderProps) {
  const style = { "--shot-accent": accent } as CSSProperties;
  const className = `screenshot-placeholder screenshot-tone-${tone % 3}${compact ? " screenshot-placeholder-compact" : ""}`;

  if (imageUrl) {
    return (
      <div className={className} style={style}>
        <div className="screenshot-toolbar" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <img className="screenshot-image" src={imageUrl} alt={label} loading="lazy" />
      </div>
    );
  }

  return (
    <div className={className} style={style} role="img" aria-label={label}>
      <div className="screenshot-toolbar" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <div className="screenshot-body">
        <p className="screenshot-label">{compact ? "" : label}</p>
      </div>
    </div>
  );
}
