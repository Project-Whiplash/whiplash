# Project Whiplash (`whiplash-r2`)

Unified-memory headroom planner, frame-pacing telemetry profiles, and split **AMD RDNA / NVIDIA RTX** ray-tracing presets for the **Whiplash** branch of the **VIctory** Direct3D 12 shader-translation runtime.

<table>
  <tr>
<img width="1280" height="640" alt="images1" src="https://github.com/user-attachments/assets/67cf21a6-9779-4069-9b84-f5fc6e1fdeb9" />
<img width="799" height="384" alt="images2" src="https://github.com/user-attachments/assets/73fe67c6-dfff-4271-84a3-10dab1756bbd" />

</table>

> [!NOTE]
> Contains strictly open-source headroom utilities and JSON/Markdown hardware profiles—zero game assets, console dumps, or proprietary SDK binaries are shipped.

## Split-Pool Hardware Envelopes

- **NVIDIA RTX (`1440p -> 4K + RT`)** — Targets 16 GB discrete VRAM and 32–48 GB host RAM using `vendor: "nvidia"` in `configs/series_x_rt.json`.
- **AMD RDNA 3/4 (`1440p -> 4K + RT`)** — Mirrors 16 GB VRAM / 32–48 GB RAM ceilings with RDNA-tuned upscaler telemetry (`vendor: "amd"`).

<p align="center">
<img width="320" height="180" alt="images3" src="https://github.com/user-attachments/assets/6fe72005-420a-4b71-9ad1-263454c5860e" />
<img width="718" height="427" alt="images4" src="https://github.com/user-attachments/assets/4c9677e3-003f-4d04-9c67-1dd8355dab01" />


## Headroom Check (TypeScript)

Validate host RAM/VRAM ceilings before launching a ray-tracing session (pagefile and shader warm-up tips live in `docs/paging_guide.md`):

```bash
npx tsx src/budgetGuard.ts --ram 48 --vram 16 --vendor nvidia --rt
```

<table>
  <tr>
 <img width="837" height="366" alt="images5" src="https://github.com/user-attachments/assets/25d2d958-b0ce-4d8b-87d6-470c16020607" />
<img width="1672" height="941" alt="images6" src="https://github.com/user-attachments/assets/1a26a5ce-59b7-48a6-8c54-188ff9c5ddcc" />

