[![make.fun](https://make.fun/badge/best-flight-game-20261126-0057.svg)](https://make.fun/bounty/best-flight-game-20261126-0057)
[![rank](https://make.fun/badge/best-flight-game-20261126-0057/sanschiko3-dotcom/best-flight-game-20261126-v1/rank.svg)](https://make.fun/bounty/best-flight-game-20261126-0057)
[![reward](https://make.fun/badge/best-flight-game-20261126-0057/sanschiko3-dotcom/best-flight-game-20261126-v1/reward.svg)](https://make.fun/bounty/best-flight-game-20261126-0057)

# Sky Courier — Ring Runner

A 3D arcade flight game built for the [make.fun best flight game bounty](https://make.fun/bounty/best-flight-game-20261126-0057).

You are a courier pilot over a green valley. Chase-camera view, throttle and
stick in your hands: thread the glowing rings in order, mind your fuel, and
bring her home onto the runway to refuel, repair, and take the next sortie.
Fly clean and the rings pay time and points; fly dirty and the valley keeps
the wreckage.

## How to play

- **Throttle:** W / S or Up / Down — more throttle, more speed, more fuel burn
- **Pitch / roll:** Arrow keys Left / Right to bank and turn, A / D also work
- **Flare / brake:** hold Space to cut speed on final approach
- **Pause:** P — **Restart:** R — **Mute:** M
- Mouse: drag to look around the cockpit view (chase cam follows the plane)

Fly through every ring in a sortie to complete it, then land on the runway
before the fuel gauge hits empty. A hard landing or terrain strike damages
the airframe; three strikes and the sortie ends. Landings refuel and repair.

## Run it

```sh
node serve.ts
# open http://localhost:8080
```

No build step, no network: `game/` is plain static files (Three.js is vendored
under `game/vendor/`), and `main.ts` hands the game in by copying `game/` and
`screenshots/` to the output directory and writing `dossier.json`.

## Screenshots

`?shot=start` shows the plane on the runway at dawn, `?shot=play` mid-sortie
through the rings, `?shot=end` the landing rollout, `?shot=storm` a low pass
through the valley at dusk. Each is a deterministic render of the game's own
code (fixed seed, autopilot flies the scene).
