import { useState, useEffect } from 'react';

function DigitalClock() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timerId = setInterval(() => {
      setTime(new Date());
    }, 1000);

    // cleanup: stop the timer when component unmounts
    return () => clearInterval(timerId);
  }, []);

  return (
    <div className="p-4">
      <h2>Digital Clock Component</h2>
      <h1 className="my-3">{time.toLocaleTimeString()}</h1>
      <p className="text-muted">{time.toLocaleDateString()}</p>
    </div>
  );
}

export default DigitalClock;