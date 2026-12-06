import type { ReactNode } from "react";
import { MotionProvider } from "@/components/providers/MotionProvider";

/** Só as páginas internas antigas usam o Motion; a home v3 não carrega a biblioteca. */
export default function Layout({ children }: { children: ReactNode }) {
  return <MotionProvider>{children}</MotionProvider>;
}
