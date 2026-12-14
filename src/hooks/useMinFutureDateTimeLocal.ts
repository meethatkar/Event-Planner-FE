"use client";

import { useEffect, useState } from "react";
import { getMinFutureDateTimeLocal } from "@/types/organizer";

export function useMinFutureDateTimeLocal(): string | undefined {
  const [minDateTimeLocal, setMinDateTimeLocal] = useState<string | undefined>(
    undefined,
  );

  useEffect(() => {
    const timer = setTimeout(() => {
      setMinDateTimeLocal(getMinFutureDateTimeLocal());
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  return minDateTimeLocal;
}

