import { useState, useEffect } from 'react';

const Loader = ({
  texts = [
    "Sristi is ON"
  ],
  speed = 100,
  eraseSpeed = 50,
  delay = 2000
}) => {
  const [textIndex, setTextIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (isDeleting && subIndex === 0) {
      setIsDeleting(false);
      setTextIndex((prevIndex) => (prevIndex + 1) % texts.length);
      return;
    }

    if (!isDeleting && subIndex === texts[textIndex].length) {
      const timer = setTimeout(() => {
        setIsDeleting(true);
      }, delay);
      return () => clearTimeout(timer);
    }

    const timeout = setTimeout(() => {
      setSubIndex((prevSubIndex) => prevSubIndex + (isDeleting ? -1 : 1));
    }, isDeleting ? eraseSpeed : speed);

    return () => clearTimeout(timeout);
  }, [subIndex, isDeleting, textIndex, texts, speed, eraseSpeed, delay]);

  return (
    <div className="w-full min-h-screen bg-[#0d0d0d] p-20 box-border">
      <span className="font-mono text-[2rem] text-[#00ff41] whitespace-nowrap border-r-[15px] border-r-[#00ff41] animate-blink">
        {texts[textIndex].substring(0, subIndex)}
      </span>
    </div>
  );
};

export default Loader;