import type { ReactNode } from "react";

export type FloatingPanelProps = {
  title: ReactNode;
  children: ReactNode;

  subtitle?: ReactNode;

  className?: string;
  contentClassName?: string;
  titleClassName?: string;
  labelClassName?: string;

  backgroundClassName?: string;
};