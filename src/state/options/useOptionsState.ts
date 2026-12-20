import { useState } from "react";

export function useOptionsState() {
    const [showChat, setShowChat] = useState(true);
    const [showAnimation, setShowAnimation] = useState(true);  
    return { showChat, showAnimation, setShowChat, setShowAnimation };
};
