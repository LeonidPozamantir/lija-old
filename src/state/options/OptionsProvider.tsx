'use client';

import { OptionsContext, OptionsContextValue } from "./OptionsContext";

export function OptionsProvider({ value, children }: { value: OptionsContextValue, children: React.ReactNode }) {

    return (
        <OptionsContext.Provider value={value}>
            {children}
        </OptionsContext.Provider>
    );
};
