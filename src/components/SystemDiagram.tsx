const flows: Record<string, [string, string[], string]> = {
  "stm32-firmware": ["UART receive path", ["PC client", "USART2 IRQ", "RX ring", "Line parser"], "Replies travel back through the TX queue. XOFF asks the client to pause."],
  "gesture-controlled-robot": ["Gesture pipeline", ["Webcam", "21 landmarks", "Class vote", "ESP32"], "A TCP command reaches the ESP32 over Wi-Fi. The L298N drives the wheels."],
  "pid-self-balancing-robot": ["Pitch feedback loop", ["Pitch error", "PID", "Motors", "Body tilt"], "↺ The MPU-6050 measures motion. The filtered pitch feeds back into the next error calculation."],
  "competition-robotics": ["Maze robot · top view", ["↑ Front", "← Left", "Arduino", "Right →"], "Three HC-SR04 sensors face the walls. The robot follows the wall on its left."],
  "pcb-design-portfolio": ["Altium progression", ["LED & 3-LED", "USB-C 3.3 V", "DC Motor PWM", "BME280 I²C"], "Five foundational 2-layer digital boards leading up to the custom 4-layer STM32F446 dev board."],
  "stm32-dev-board": ["4-layer stackup & power", ["USB-C + TVS", "TLV76733 LDO", "STM32F446RE", "SWD & 3×16 GPIO"], "Stackup: Top Signal · Inner 1 GND · Inner 2 +3.3 V · Bottom Signal (49 × 56 mm, 0.6/0.3 mm vias)."]
};

export function SystemDiagram({ id }: { id: string }) {
  const data = flows[id];
  if (!data) return null;
  const [title, nodes, caption] = data;
  const maze = id === "competition-robotics";
  return (
    <figure className="rounded-xl border border-[color:var(--border)] p-4">
      <figcaption className="mb-4 text-sm font-semibold">{title}</figcaption>
      <div className={maze ? "grid grid-cols-3 gap-2" : "flex flex-col items-center gap-1 sm:flex-row"}>
        {nodes.map((node, i) => (
          <div key={node} className={maze ? (i === 0 ? "col-start-2 col-span-1" : "row-start-2") : "flex w-full flex-col items-center gap-1 sm:flex-row"}>
            {!maze && i > 0 && <span aria-hidden className="signal rotate-90 sm:rotate-0">→</span>}
            <span className="block w-full rounded-md bg-blue-500/10 px-1 py-3 text-center font-mono text-xs">{node}</span>
          </div>
        ))}
      </div>
      <div className="mt-3 text-sm leading-relaxed text-fg-muted">{caption}</div>
    </figure>
  );
}
