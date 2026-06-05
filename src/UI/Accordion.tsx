import { useState } from "react";

const data = [
  {
    id: 1,
    title: "Learn react",
    description:
      "React is javascript framework for building interactive and scalable ui which follows component based architecture React is javascript framework for building interactive and scalable ui which follows component based architecture",
  },
  {
    id: 2,
    title: "Learn Next",
    description:
      "React is javascript framework for building interactive and scalable ui which follows component based architecture React is javascript framework for building interactive and scalable ui which follows component based architecture",
  },
  {
    id: 3,
    title: "Learn Javascript",
    description:
      "React is javascript framework for building interactive and scalable ui which follows component based architecture React is javascript framework for building interactive and scalable ui which follows component based architecture",
  },
];

export default function Accordion() {
  const [openId, setOpenId] = useState(null);
  return (
    <div>
      <h1>Accordion Component</h1>
      {data.map((item) => (
        <div key={item.id}>
          <button
            style={{ width: "100%" }}
            onClick={() =>
              setOpenId((prev) => (prev === item.id ? null : item.id))
            }
          >
            {item.title}
          </button>
          <p style={{ width: "100%",maxHeight: openId===item.id ?"500px":"0", transition:"max-height 0.3s ease" }}>
            {openId === item.id ? item.description : null}
          </p>
        </div>
      ))}
    </div>
  );
}
