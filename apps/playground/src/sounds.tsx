import { render } from "preact";
import { useRef, useState } from "preact/hooks";
import { SOUND_NAMES, SoundPlayer, type SoundName } from "../../../packages/overlay/src/sounds/synth.ts";
import { setSoundPlayer } from "../../../packages/overlay/src/sounds/output.ts";
import { ScrubHandle } from "../../../packages/overlay/src/ui/components/ScrubHandle/ScrubHandle.tsx";
import "../../../packages/overlay/src/ui/styles/tokens.css";
import "../../../packages/overlay/src/ui/components/ScrubHandle/ScrubHandle.css";

// The sounds page (sounds.html): each of Pilot's sounds, to listen to while tuning them in sounds/synth.ts, and
// Pilot's own wheel (ScrubHandle) to drag for its clicks.

const WHEN: Record<SoundName, string> = {
  sent: "Changes sent: Send, a comment, a task",
  done: "A job is done, checked, and its changes are in the code",
  reply: "The agent replied in a thread, asked something, or brought versions",
  stuck: "Something's stuck with jobs waiting: Pilot not running, the agent failed or went quiet",
  tick: "The wheel, dragged: a line turns past its middle",
};

const player = new SoundPlayer();
// What the wheel plays from, as mountPilot sets it.
setSoundPlayer(player);

const list = document.getElementById("list") as HTMLUListElement;
for (const name of SOUND_NAMES) {
  const item = document.createElement("li");
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = `▶ ${name[0]?.toUpperCase()}${name.slice(1)}`;
  // The click itself unlocks audio (the player listens for it first, in the capture phase).
  button.addEventListener("click", () => player.play(name));
  const when = document.createElement("span");
  when.textContent = WHEN[name];
  item.append(button, when);
  list.append(item);
}

/** A value from 0 to 100 with Pilot's wheel, held at its limits as heldDrag holds a field's. */
function Wheel() {
  const [value, setValue] = useState(50);
  const start = useRef(50);
  return (
    <div class="wheel-demo">
      <span class="scrub-field">
        <input value={String(value)} readOnly />
        <ScrubHandle
          onStart={() => {
            start.current = value;
            return true;
          }}
          onScrub={(steps) => {
            const wanted = start.current + steps;
            setValue(Math.max(0, Math.min(100, wanted)));
            return wanted > 100 ? wanted - 100 : wanted < 0 ? wanted : 0;
          }}
        />
      </span>
      <span>Drag the wheel up and down: 0 to 100, Shift for ×10</span>
    </div>
  );
}

render(<Wheel />, document.getElementById("wheel") as HTMLElement);
