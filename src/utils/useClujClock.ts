import { useEffect, useState } from 'react';

function formatClujTime(): string {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Europe/Bucharest',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(new Date());
  } catch {
    return '--:--';
  }
}

export function useClujClock(): string {
  const [time, setTime] = useState(formatClujTime);

  useEffect(() => {
    const id = window.setInterval(() => setTime(formatClujTime()), 30000);
    return () => window.clearInterval(id);
  }, []);

  return time;
}
