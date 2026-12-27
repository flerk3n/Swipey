/** Building blocks shared by the phone's screens, named after their Compose counterparts. */
import type { ReactNode } from "react";
import { Icon, type IconName } from "../icons";

export function PrimaryButton(props: {
  children: ReactNode;
  onClick: () => void;
  disabled?: boolean;
  compact?: boolean;
}) {
  return (
    <button
      type="button"
      className={`ph-btn ph-btn-primary${props.compact ? " ph-btn-compact" : ""}`}
      onClick={props.onClick}
      disabled={props.disabled}
    >
      {props.children}
    </button>
  );
}

export function SecondaryButton(props: {
  children: ReactNode;
  onClick: () => void;
  disabled?: boolean;
}) {
  return (
    <button
      type="button"
      className="ph-btn ph-btn-secondary"
      onClick={props.onClick}
      disabled={props.disabled}
    >
      {props.children}
    </button>
  );
}

export function IconButton(props: { icon: IconName; label: string; onClick: () => void }) {
  return (
    <button type="button" className="ph-icon-btn" aria-label={props.label} onClick={props.onClick}>
      <Icon name={props.icon} />
    </button>
  );
}

export function Tag(props: { text: string; selected?: boolean; onClick?: () => void }) {
  const className = `ph-tag${props.selected ? " is-selected" : ""}`;
  return props.onClick ? (
    <button
      type="button"
      className={className}
      aria-pressed={props.selected ?? false}
      onClick={props.onClick}
    >
      {props.text}
    </button>
  ) : (
    <span className={className}>{props.text}</span>
  );
}

export function Toggle(props: { label: string; checked: boolean; onChange: () => void }) {
  return (
    <button
      type="button"
      role="switch"
      className="ph-toggle"
      aria-label={props.label}
      aria-checked={props.checked}
      onClick={props.onChange}
    />
  );
}
