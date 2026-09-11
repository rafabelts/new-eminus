import { useEffect, useState } from "react";
import { deadlineStatus } from "../utils/deadline-status";

export function useTimeLeft(date: string) {
  const [now, setNow] = useState(Date.now);
  useEffect(() => {
    const interval = setInterval(() => setNow(Date.now()), 60000);
    return () => clearInterval(interval);
  }, []);
  return deadlineStatus(date, now);
}
