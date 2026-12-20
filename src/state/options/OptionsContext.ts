import { createContext } from "react";
import type { useOptionsState } from "./useOptionsState";

export type OptionsContextValue = ReturnType<typeof useOptionsState>;

export const OptionsContext = createContext<OptionsContextValue | null>(null);
