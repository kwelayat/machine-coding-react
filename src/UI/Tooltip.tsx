import { useRef, useState } from "react";

export default function Tooltip({ text, children }) {
  const [show, setShow] = useState(false);
  const [pos, setPos] = useState({ top: 0, left: 0 });
  const ref = useRef(null);

  let timer;

  const handleEnter = () => {
    setTimeout(() => {
      const rect = ref.current.getBoundingClientRect();

      setPos({
        top: rect.top - 30,
        left: rect.left + rect.right / 2,
      });

      setShow(true);
    }, 200);
  };

  const handleLeave = () => {
    setShow(false);
    clearTimeout(timer);
  };
  return (
    <>
      <span
        ref={ref}
        onMouseEnter={handleEnter}
        onMouseLeave={handleLeave}
        onFocus={handleEnter}
        onBlur={handleLeave}
        style={{ display: "inline-block" }}
      >
        {children}
      </span>

      {show && (
        <div
          style={{
            position: "fixed",
            top: pos.top,
            left: pos.left,
            transform: "translateX(-50%)",
            background: "black",
            color: "white",
            padding: "4px 8px",
            fontSize: "12px",
          }}
        >
          {text}
        </div>
      )}
    </>
  );
}
