<p align="center">
  <img src="docs/hero.png" width="100%" alt="Geneva Drive Generator: Geneva drives drawn in the browser, four numbers in, a DXF out">
</p>

<p align="center">
  <a href="https://SindiSekkas.github.io/geneva-drive-generator/"><img src="https://img.shields.io/badge/Open_the_generator-F2B45A?style=for-the-badge" alt="Open the generator"></a>
  <img src="https://img.shields.io/badge/React_19-0F1530?style=for-the-badge&logo=react&logoColor=F2B45A" alt="React 19">
  <img src="https://img.shields.io/badge/TypeScript-0F1530?style=for-the-badge&logo=typescript&logoColor=F2B45A" alt="TypeScript">
  <img src="https://img.shields.io/badge/MIT-0F1530?style=for-the-badge" alt="MIT">
</p>

A [Geneva drive](https://en.wikipedia.org/wiki/Geneva_drive) turns a steady spin into a step, a pause, a step. You'll find one in film projectors, indexing tables, watch movements and the machines that fill yogurt cups. This page draws one from four numbers, shows it turning, and hands you a DXF for Fusion 360 or any other CAD program. Everything runs in the browser; nothing is uploaded.

## What it does

- **Four numbers in, the rest follows.** Positions, one radius, pin diameter and clearance; the centre distance, slots and stop arcs are worked out for you.
- **Watch it turn.** A live top view with measurements: the pin drops into a slot, nudges the wheel on, and the stop disc holds it still.
- **A DXF that drops into Fusion 360.** AutoCAD R12, millimetres, the wheel and the crank on separate layers at their working distance.
- **Only drives you could build.** Push a slider too far and it stops at the last value that still gives a working drive, with a note saying why.
- **Links keep your numbers.** The address bar holds the configuration, so sending the link sends the drive.

<p align="center">
  <img src="docs/drive.svg" width="520" alt="The default drive turning: the crank goes round steadily, the six-slot wheel steps and rests">
  <br>
  <sub>Six slots: the wheel moves through 120° of each crank turn and rests for the other 240°</sub>
</p>

## How it looks

<p align="center">
  <img src="docs/bench.jpg" alt="The bench: your numbers, the live preview, the derived values and the DXF download">
</p>

<p align="center">
  <img src="docs/phone-1.jpg" width="240" alt="The page on a phone">&nbsp;&nbsp;
  <img src="docs/phone-2.jpg" width="240" alt="Your numbers on a phone">&nbsp;&nbsp;
  <img src="docs/phone-3.jpg" width="240" alt="The preview on a phone">
  <br>
  <sub>On a phone: the night sky · your numbers · the preview</sub>
</p>

## Into Fusion 360

1. Press **Download DXF**. You get `geneva-drive.dxf`.
2. In Fusion: **Insert → Insert DXF** and pick the file.
3. The wheel and the crank arrive on separate layers, at their real centre distance.
4. Extrude each layer to the thickness you want and add a shaft hole.

## Parameters

| Symbol | Meaning |
|---|---|
| `n` | number of positions (≥ 3) |
| `a` *or* `b` | drive crank radius *or* Geneva wheel radius (pick which one you set) |
| `p` | pin diameter |
| `t` | allowed clearance |

Everything else (`c`, `s`, `w`, `y`, `z`, `v`) is derived, with the formulas shown on the page.

<details>
<summary><b>Development</b></summary>

```bash
npm install
npm run dev       # http://localhost:5173/geneva-drive-generator/
npm test          # vitest
npm run build     # production build → dist/
```

Pushing to `master` runs [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml): tests, build, then GitHub Pages. In a fork, set Settings → Pages → Source to "GitHub Actions" and the site appears at `https://<your-username>.github.io/geneva-drive-generator/`.

</details>

## Attribution

The math and geometry approach were ported from
[benbrandt22/genevaGen](https://github.com/benbrandt22/genevaGen) (MIT, ©
2014 Ben Brandt). The formulas originate in J. E. Johnson's
[New Gottland blog post](https://web.archive.org/web/20141016211828/http://newgottland.com/2012/01/08/make-geneva-wheels-of-any-size/),
which cites Ronald A. Walsh's *Handbook of Machining and Metalworking
Calculations*. See [ATTRIBUTION.md](./ATTRIBUTION.md) and
[THIRD_PARTY_LICENSES](./THIRD_PARTY_LICENSES) for details.

## License

MIT — see [LICENSE](./LICENSE). Font: Nunito, SIL Open Font License.
