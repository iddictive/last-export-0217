<p align="center">
  <a href="https://iddictive.github.io/last-export-0217/">
    <img src="media/hero-night-train.jpg" alt="Last Export — night train crossing the rain-soaked brick viaduct" width="1200">
  </a>
</p>

<h1 align="center">Last Export</h1>

<p align="center">
  A first-person 3D browser game and KADR Engine (Rust + WebGPU + WASM) showcase set in a rain-soaked night print shop — with UV &amp; thermal optics, live 3D portals, a black-hole freight lift, and a 1966 Honda S800 at Spa-Francorchamps.
</p>

<p align="center">
  <strong><a href="https://iddictive.github.io/last-export-0217/">Play in Browser ↗</a></strong> ·
  <strong><a href="https://iddictive.github.io/last-export-0217/?benchmark=1">Run Built-in Benchmark ↗</a></strong> ·
  <a href="#screenshots">Screenshots</a> ·
  <a href="#controls">Controls</a> ·
  <a href="#kadr-engine-rust--webgpu--wasm">KADR Engine</a> ·
  <a href="#open-source-at-666-stars">666 Stars</a>
</p>

> No guarantees this runs cleanly on every machine or browser — if it boots without surprises on your setup, consider yourself lucky.

## What's inside

What started as a 24-hour browser experiment evolved over 14 days into a multi-zone 3D world and graphics benchmark running directly in the browser without installs or sign-in:

| Area | What you can try |
| --- | --- |
| Night print shop & viaduct | Wet brick yard, passing night train with 4-layer refractive rain, wipers, and headlamp spray, operating press, proof table, and ORBIS 35mm film room. |
| Physical lighting & optics | Flashlight with white, red, and UV modes, planar washroom mirror reflections, bare open-cap fixtures, and physical thermal goggles. |
| Freight lift & black hole | Drop out of the shaft past a gravitationally lensed black hole (`Interstellar`-style shadow and accretion ring) with 3D volumetric slices into flooded Level `−1` — no loading cut. |
| Tactical pistol | Rigged 9mm foreman pistol with recoil, muzzle flash, live brass shell ejection, and ballistics foley. |
| Bay 18 → Spa-Francorchamps | Climb into a 1966 Honda S800, hold the diegetic 3D tuning tablet in your hands, and drive straight through a live 3D portal onto the 7 km Spa circuit (plus the 35mm KP-35 ORBIS film-gate plunge). |
| Built-in benchmark | Launch via [`?benchmark=1`](https://iddictive.github.io/last-export-0217/?benchmark=1) (or `Esc → Graphics → Benchmark`) for an automated camera fly-through from `720p` to `8K` with frame-time percentiles and JSON report export. |

## Screenshots

<table>
  <tr>
    <td width="50%">
      <img src="media/still-workshop.jpg" alt="Night print shop workshop with press, proof table, and ORBIS neon">
      <br><sub>Night print shop, operating press, and ORBIS film room</sub>
    </td>
    <td width="50%">
      <img src="media/preview-kadr-rust.jpg" alt="KADR Engine running on Rust and wgpu 31 in the rain-soaked yard">
      <br><sub>KADR Engine (Rust + wgpu 31) live rain in the brick yard</sub>
    </td>
  </tr>
  <tr>
    <td width="50%">
      <img src="media/still-uv-mirror.jpg" alt="UV flashlight mode in front of planar washroom mirror">
      <br><sub>UV flashlight mode and planar mirror reflections</sub>
    </td>
    <td width="50%">
      <img src="media/still-thermal.jpg" alt="Physical thermal vision goggles inside the print hall">
      <br><sub>Physical thermal vision mode inside the print hall</sub>
    </td>
  </tr>
  <tr>
    <td width="50%">
      <img src="media/still-blackhole-gargantua.jpg" alt="Gravitationally lensed black hole with dark event horizon and accretion ring in KADR">
      <br><sub>Black hole with event horizon shadow and accretion ring in KADR</sub>
    </td>
    <td width="50%">
      <img src="media/still-tablet-palm-grip.jpg" alt="3D tuning tablet held in the left palm inside the Honda S800 cockpit">
      <br><sub>Diegetic 3D tuning tablet held in hands inside the 1966 Honda S800</sub>
    </td>
  </tr>
</table>

<p align="center">
  <img src="media/still-spa-portal.jpg" alt="1966 Honda S800 cockpit inside Bay 18 garage facing the live 3D portal onto Spa-Francorchamps" width="1200">
  <br><sub>Bay 18 garage: 1966 Honda S800 facing the live 3D portal straight onto sunset Spa-Francorchamps</sub>
</p>

## Controls

All keyboard bindings can be remapped in **`Esc → Settings → Controls`**. On touchscreens, on-screen controls appear automatically. The interface supports **English**, **Russian**, and **Spanish**.

| Context | Input | Action |
| --- | --- | --- |
| On foot | `WASD` + mouse | Move and look |
| On foot | `E` | Interact, pick up gear, board car, operate lift |
| On foot | `F` / `V` | Toggle flashlight / cycle white, red, and UV modes |
| On foot | `T` | Toggle thermal goggles |
| On foot | `Q` / `LMB` / `RMB` / `R` | Equip pistol / fire / aim / reload (`?loadout=all` unlocks full kit) |
| On foot | `I` + `E` | Draw and inhale Rapida (10 s Slo-Mo & spectral optics) |
| On foot | `Esc` | Pause menu, graphics settings, rebindable controls, and benchmark |
| Driving (Honda S800) | `WASD` / `Space` / `Shift` | Drive / handbrake / clutch |
| Driving (Honda S800) | `T` | Open 3D tuning tablet in hands |
| Driving (Honda S800) | `H` / `G` / `Q` `E` | Stabilization / gearbox mode / manual gears |
| Driving (Honda S800) | `F` `L` / `K` / `V` / `X` | Headlights / wipers / camera / exit car |

Pick up the flashlight from the worktable first; follow UV marks to locate the thermal goggles and lift key.

## KADR Engine (Rust + WebGPU + WASM)

After hitting browser WebGL2 limits, Safari's 16-sampler Metal cap, and multi-thousand-line generated Three.js TSL shaders, this build ships **KADR Engine** — a custom **Rust + `wgpu 31` + WGSL + WASM** renderer paired with the game's simulation in a hybrid runtime (with automatic Three.js fallback on browsers without WebGPU).

| Component | Live in this release |
| --- | --- |
| Primary renderer | Custom Rust + `wgpu 31` + WGSL + WASM (`KADR Engine`), automatic fallback when WebGPU is unavailable |
| Pacing & scale | Tested at 60 FPS on Apple Silicon WebGPU (`1280×720` ~0.3 ms CPU; Retina `2323×2323` 57–60 FPS) |
| Scenes & systems | Night viaduct & train, print hall, Level `−1` black hole, ORBIS 35mm gate plunge, Bay 18 garage, 7 km Spa-Francorchamps |
| Vehicle dynamics | ISO 4138 / ISO 3888-2 audited 1966 Honda S800 model (build-protected; excluded from future open-source release) |

## Open source at 666 stars

This repository hosts the **compiled GitHub Pages demo**, not the source tree.

At **666 GitHub stars**, I will publish the source code for the whole project (scenes, tooling, camera editor, KADR renderer, and the edited development story) so anyone who wants can dig in and build on it — **everything except the car physics**, which I am keeping for another game.

## Credits

Created by [Mikhail Drozdov](https://iddictive.us/) · [Formatry](https://formatry.cc/) · [Dependency licenses](docs/licenses)

*Afterlight* served as an initial visual reference only; none of its code or assets are included.
