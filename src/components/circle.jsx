import { Stage, Layer, Circle, Line } from "react-konva";
import { useMemo, useState, useEffect } from "react";
import { HexColorPicker } from "react-colorful";


export default function StringArtCanvas({
  totalPoints = 500,
  radius = 400,
  connections = [],
}) {
  const size = 800;
  const center = size / 2;

  // STEP = which line is active (highlight)
  const [currentIndex, setCurrentIndex] = useState(0);

  // Pre-calc points
  const points = useMemo(() => {
    return Array.from({ length: totalPoints }, (_, i) => {
      const angle = (i / totalPoints) * Math.PI * 2;
      return {
        x: center + Math.cos(angle) * radius,
        y: center + Math.sin(angle) * radius,
      };
    });
  }, [totalPoints, radius]);

  // Lines state
  const [lines, setLines] = useState([]);
  const [color, setColor] = useState("#000000");
  const [bgcolor, setbgColor] = useState("#ffffff");

  const [thikness,setThikness] = useState(0.5);
  const currentLine = lines[currentIndex];
  const fromIndex = currentLine?.from;
  const toIndex   = currentLine?.to;
  // Initialize lines when connections change
  useEffect(() => {
    setLines(
      connections.map(([a, b]) => ({
        from: a,
        to: b,
      }))
    );
    setCurrentIndex(0);
  }, [connections]);

  // Auto-complete function
        function autoComplete() {
        let i = currentIndex;

        const interval = setInterval(() => {
            if (i >= lines.length) {
            clearInterval(interval); // stop when all lines are highlighted
            return;
            }
            setCurrentIndex(i);
            i++;
        }, 20); // 20ms delay between each line, adjust as needed
        }

  // Reset all lines to start
    // Reset all lines to start
        function resetToStart() {
          setCurrentIndex(0); // highlight reset
          // setLines([]);       // remove all lines permanently
        }



  // Show next line (highlight)
  function showNext() {
    if (currentIndex >= lines.length) return;
    setCurrentIndex((i) => i + 1);
  }

  // Show previous line (highlight)
  function showPrevious() {
    if (currentIndex <= 0) return;
    setCurrentIndex((i) => i - 1);
  }

  return (
    <>
    <div className="w-full">
      {/* Canvas */}
      <Stage width={size} height={size} style={{ backgroundColor: bgcolor }} className="flex flex-col items-center p-4"> 
        <Layer>

          {/* Nails */}
          {points.map((p, i) => (
            <Circle key={i} x={p.x} y={p.y} radius={2} fill="#888" />
          ))}

          {/* Strings */}
          {lines.map((l, i) => (
            <Line
              key={i}
              points={[
                points[l.from].x,
                points[l.from].y,
                points[l.to].x,
                points[l.to].y,
              ]}
              stroke={color}
              strokeWidth={i < currentIndex ? thikness : 0}  // highlight current line
            />
          ))}

        </Layer>
      </Stage>

      {/* Controls */}
      <div style={{ marginTop: 12, display: "flex", gap: 10 }}>
        <button onClick={showPrevious} className="btn btn-primary">◀ Previous</button>
        <button onClick={showNext} className="btn btn-primary">Next ▶</button>
        <button onClick={autoComplete} className="btn btn-primary">|| auto</button>
        <button onClick={resetToStart} className="btn btn-primary">[[Reset]]</button>
        <br />
        <div className="card w-72 bg-base-200 shadow-xl border border-base-300">
        <div className="card-body gap-4">
          <h2 className="card-title text-sm">Pick String Color</h2>

          <HexColorPicker color={color} onChange={setColor} />

          <div className="flex items-center justify-between">
            <span className="text-sm font-mono">{color}</span>
            <div
              className="w-6 h-6 rounded border"
              style={{ backgroundColor: color }}
            />
          </div>
          
        </div>
        <input
          type="range"
          min="0"
          max="10"
          step="0.01"
          value={thikness}
          onChange={(e) => setThikness(Number(e.target.value))}
          className="range range-primary"
        />
      </div>
      <div className="flex card w-72  bg-base-200 shadow-xl border border-base-300">{currentIndex || 0} <button  className="btn btn-primary m-2">from pt:- {fromIndex || 0}</button> <button className="btn btn-accent m-2">to pt:- {toIndex || 0}</button></div>
        </div>
        <div className="card-body gap-4">
            <h2 className="card-title text-sm">Pick String Color</h2>

            <HexColorPicker color={bgcolor} onChange={setbgColor} />

            <div className="flex items-center justify-between">
              <span className="text-sm font-mono">{bgcolor}</span>
              <div
                className="w-6 h-6 rounded border"
                style={{ backgroundColor: bgcolor }}
              />
            </div>
            
          </div>
          </div>
    </>
  );
}
