import { SystemDiagram } from "./SystemDiagram";
import { useState } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import "./gesture.css";

const repo = "https://github.com/AniketT0008/gesture-controlled-robot";
const source = repo + "/blob/4b2b886909e01060b01969e4fd4fbcf087e83ddf/";
const samples = [
  ["Forward", 60, 12], ["Backward", 59, 12], ["Left", 62, 13],
  ["Right", 61, 12], ["Stop", 61, 12],
] as const;

export function GestureStudy() {
  const [matrix, setMatrix] = useState(false);
  return (
    <div className="gesture-study overflow-y-auto px-5 py-4">
      <p><b>My contribution.</b> I designed the system architecture, wired the ESP32 and motor driver, assembled the chassis and troubleshot the hardware. AI generated the Python software and ESP32 firmware.</p>
      <div className="gs-clips">
        {[
          ["gesture-robot", "Robot in motion"],
          ["gesture-detection", "Live hand tracking"],
        ].map(([file, label]) => (
          <figure key={file}>
            <video controls muted loop playsInline preload="metadata" aria-label={label}
              poster={`/images/projects/${file}.png`} src={`/videos/${file}.mp4`} />
            <figcaption>{label}</figcaption>
          </figure>
        ))}
      </div>
      <div className="gs-stats">
        <div><strong>303</strong>Labeled samples</div>
        <div><strong>5</strong>Commands</div>
        <div><strong>61/61</strong>Validation correct</div>
      </div>
      <a href={repo} target="_blank" rel="noreferrer">View source on GitHub <ArrowUpRight size={16} /></a>

      <section>
        <h3>Why left and right were getting mixed up</h3>
        <p>The first classifier used MobileNetV2 on photos. It confused a thumb pointing left with one pointing right. The revised pipeline tracks where the thumb sits relative to the wrist and fingers.</p>
        <p>OpenCV reads the webcam. MediaPipe returns 21 hand landmarks, each with x, y and z coordinates. That gives the classifier 63 numbers per sample.</p>
        <div className="gs-net" aria-label="Neural network layers">
          {["Input", "Hidden 1", "Hidden 2", "Output"].map((label, i) => (
            <div key={label}><strong>{[63,64,32,5][i]}</strong>{label}{i < 3 && <ArrowRight size={15} aria-hidden />}</div>
          ))}
        </div>
        <p>The two hidden layers and output layer have 4,096, 2,080 and 165 parameters respectively. The classifier has 6,341 trainable parameters in total, excluding MediaPipe.</p>
      </section>

      <section>
        <h3>How the classifier performed</h3>
        <p>The training script uses 242 samples and holds out 61 using a stratified 80/20 split with seed 42. A repeat run correctly classified all 61, including 13 left and 12 right gestures.</p>
        <div className="gs-switch" role="group" aria-label="Evaluation view">
          <button aria-pressed={!matrix} onClick={() => setMatrix(false)}>Dataset</button>
          <button aria-pressed={matrix} onClick={() => setMatrix(true)}>Confusion matrix</button>
        </div>
        {matrix ? (
          <div className="gs-table">
            <table>
              <caption>Actual gestures down the left, predictions across the top</caption>
              <thead><tr><th scope="col">Actual</th>{samples.map(([name]) => <th scope="col" key={name} title={name}>{name.slice(0,3)}</th>)}</tr></thead>
              <tbody>{samples.map(([name,,count], i) => (
                <tr key={name}><th scope="row">{name}</th>{samples.map(([col],j) =>
                  <td key={col} className={i === j ? "gs-hit" : ""}>{i === j ? count : 0}</td>)}</tr>
              ))}</tbody>
            </table>
          </div>
        ) : samples.map(([name,count]) => (
          <div key={name} className="gs-bar"><span>{name}</span><span><i style={{width: `${count / 62 * 100}%`}} /></span>{count}</div>
        ))}
        <p><b>What 100% means here.</b> This score describes one split of the recorded dataset. It doesn’t measure live driving accuracy or generalization to new users, cameras or lighting.</p>
        <div className="gs-links"><a href={source+"gesture_data.csv"}>Dataset ↗</a><a href={source+"train_classifier.py"}>Training script ↗</a></div>
      </section>

      <section>
        <h3>From a gesture to motor movement</h3>
        <SystemDiagram id="gesture-controlled-robot" />
        <ol className="gs-path">
          <li><b>Laptop · Python</b> A capture thread reads the webcam while the classifier predicts forward, backward, left, right or stop.</li>
          <li><b>Command filter</b> The controller discards predictions below 70% confidence. Three of the last five predictions must agree before it sends a command.</li>
          <li><b>Wi-Fi · TCP</b> A worker thread sends the command. A 300 ms cooldown limits repeats of the same command. A change in direction can go through immediately after the vote.</li>
          <li><b>ESP32 → L298N → two geared DC motors</b> The ESP32 sets direction and speed for each wheel. A front caster supports the chassis.</li>
        </ol>
        <details>
          <summary>ESP32 and L298N wiring</summary>
          <table>
            <thead><tr><th>Driver</th><th>ESP32 GPIO</th><th>Function</th></tr></thead>
            <tbody>{[["IN1 / IN2","16 / 4","Motor A direction"],["IN3 / IN4","23 / 22","Motor B direction"],["ENA / ENB","17 / 21","Speed control"],["GND","GND","Common ground"]].map(row =>
              <tr key={row[0]}>{row.map((cell, index) => <td key={index}>{cell}</td>)}</tr>)}</tbody>
          </table>
          <p>The battery supplies motor power to the L298N.</p>
        </details>
        <div className="gs-links"><a href={source+"control.py"}>Controller ↗</a><a href={source+"espCode.ino"}>Firmware ↗</a></div>
      </section>
      <section>
        <h3>What I’d test next</h3>
        <p>If hand tracking or Wi-Fi drops out, the robot can keep its last command. I’d add a timeout on the ESP32 and test automatic stopping before measuring end-to-end latency and testing with new users.</p>
      </section>
    </div>
  );
}
