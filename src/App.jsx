import { useState, useEffect, useRef } from "react";

const PetalRing = ({ count }) => {
  const petals = 16;

  return (
    <div style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
      {Array.from({ length: petals }).map((_, i) => {
        const angle = (i / petals) * 360;

        return (
          <div
            key={i}
            style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              width: 18,
              height: 38,
              borderRadius: "50%",
              background: `hsl(${210 + i * 3},80%,75%)`,
              opacity: count > 0 ? 0.2 : 0.08,
              transformOrigin: "50% 100%",
              transform: `translateX(-50%) rotate(${angle}deg) translateY(-170px)`
            }}
          />
        );
      })}
    </div>
  );
};

const Ripple = ({ id, onDone }) => {
  useEffect(() => {
    const t = setTimeout(onDone, 700);
    return () => clearTimeout(t);
  }, []);

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        borderRadius: "50%",
        border: "2px solid rgba(59,130,246,0.6)",
        animation: "ripple 0.7s ease-out forwards"
      }}
    />
  );
};

export default function RadhaTallyCounter() {

  const [count, setCount] = useState(0);
  const [ripples, setRipples] = useState([]);
  const [milestone, setMilestone] = useState(null);

  const rippleId = useRef(0);

  const MILESTONES = [8, 16, 27, 54, 108, 216, 324, 432, 540, 648, 756, 864, 972, 1080];

  const handleCount = () => {

    const next = count + 1;
    setCount(next);

    const id = rippleId.current++;
    setRipples((r) => [...r, id]);

    if (MILESTONES.includes(next)) {
      setMilestone(next);
      setTimeout(() => setMilestone(null), 2000);
    }

  };

  const handleReset = () => {
    setCount(0);
    setMilestone(null);
  };

  const nextMilestone = MILESTONES.find((m) => m > count);

  return (

    <div
      style={{
        height: "100vh",
        width: "100vw",
        background: "linear-gradient(135deg,#dbeafe,#60a5fa)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "Georgia"
      }}
    >

      <style>{`

      body{margin:0}

      @keyframes ripple{
        from{transform:scale(1);opacity:1}
        to{transform:scale(2.2);opacity:0}
      }

      .counter-btn{
        border:none;
        background:none;
        cursor:pointer;
      }

      .counter-btn:active .inner-circle{
        transform:scale(0.95);
      }

      .reset-btn{
        margin-top:30px;
        padding:10px 25px;
        border-radius:30px;
        border:1px solid black;
        background:white;
        color:black;
        cursor:pointer;
      }

      .reset-btn:hover{
        background:black;
        color:white;
      }

      `}</style>

      <h1 style={{ color: "black", marginBottom: "30px" }}>
        Radha Counter
      </h1>

      <button className="counter-btn" onClick={handleCount}>

        <div
          style={{
            position: "relative",
            width: 320,
            height: 320,
            display: "flex",
            alignItems: "center",
            justifyContent: "center"
          }}
        >

          <PetalRing count={count} />

          {ripples.map((id) => (
            <Ripple
              key={id}
              id={id}
              onDone={() => setRipples(r => r.filter(x => x !== id))}
            />
          ))}

          <div
            className="inner-circle"
            style={{
              width: 240,
              height: 240,
              borderRadius: "50%",
              background: "radial-gradient(circle,#fff,#dbeafe,#3b82f6)",
              boxShadow: "0 10px 40px rgba(0,0,0,0.2)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center"
            }}
          >

            <div
              style={{
                fontSize: "4rem",
                fontWeight: "bold",
                color: "black"
              }}
            >
              {count}
            </div>

            <div style={{ fontSize: "0.8rem", color: "black" }}>
              tap to count
            </div>

          </div>

        </div>

      </button>


      {nextMilestone && (
        <div style={{ marginTop: 20, textAlign: "center" }}>

          <div style={{ color: "black" }}>
            {count} / {nextMilestone}
          </div>

          <div
            style={{
              width: 220,
              height: 5,
              background: "#cbd5f5",
              borderRadius: 10,
              overflow: "hidden",
              marginTop: 5
            }}
          >
            <div
              style={{
                width: `${(count / nextMilestone) * 100}%`,
                height: "100%",
                background: "linear-gradient(90deg,#60a5fa,#2563eb)"
              }}
            />
          </div>

        </div>
      )}


      {milestone && (

        <div
          style={{
            position: "fixed",
            top: "30%",
            background: "#2563eb",
            color: "white",
            padding: "10px 30px",
            borderRadius: 10,
            fontSize: "18px"
          }}
        >
          🌸 {milestone} Radha Complete 🌸
        </div>

      )}


      <button className="reset-btn" onClick={handleReset}>
        Reset
      </button>
      <div
        style={{
          marginTop: "30px",
          display: "flex",
          gap: "8px",
          flexWrap: "wrap",
          justifyContent: "center",
          maxWidth: 320
        }}
      >
        {MILESTONES.map((m) => (
          <div
            key={m}
            style={{
              padding: "4px 10px",
              borderRadius: "20px",
              fontSize: "12px",
              background: count >= m ? "#2563eb" : "#bfdbfe",
              color: count >= m ? "white" : "black",
              border: "1px solid #1e3a8a",
              fontWeight: count >= m ? "bold" : "normal"
            }}
          >
            {m}
          </div>
        ))}
      </div>
    </div>

  );

}