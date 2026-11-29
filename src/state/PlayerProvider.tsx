'use client';

import { PlayerContext } from "./PlayerContext";

export function PlayerProvider({ value, children }: { value, children: React.ReactNode }) {

    return (
        <PlayerContext.Provider value={value}>
            {children}
        </PlayerContext.Provider>
    );
};
