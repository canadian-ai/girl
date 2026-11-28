// Regenerate with: bun scripts/render-readme-header.mjs
import { readFile, writeFile } from "node:fs/promises";
import { render } from "takumi-js@2.14.0";

const width = 1280;
const height = 384;
const logo = await readFile(new URL("../docs/icon-white-192x192.png", import.meta.url));
const logoURL = "data:image/png;base64," + logo.toString("base64");

const header = `
<div style="display:flex; position:relative; align-items:center; box-sizing:border-box;
    width:1280px; height:384px; padding:52px 64px; gap:46px; overflow:hidden;
    border:1px solid #5a4a31; border-radius:20px;
    color:#f5efe2; background:linear-gradient(110deg,#15120e 5%,#211b12 62%,#302312 100%);">
  <div style="position:absolute; inset:0; background-image:
      linear-gradient(to right,#d7a84a13 1px,transparent 1px),
      linear-gradient(to bottom,#d7a84a13 1px,transparent 1px);
      background-size:32px 32px;"></div>
  <div style="display:flex; position:relative; flex-direction:column; justify-content:center; width:480px;">
    <div style="display:flex; align-items:center; gap:22px;">
      <div style="display:flex; width:78px; height:78px; align-items:center; justify-content:center;
          border:1px solid #6c5433; border-radius:18px; background:#30251a;">
        <img src="${logoURL}" width="48" height="48" alt="">
      </div>
      <div style="font-size:108px; font-weight:800; letter-spacing:-7px; line-height:1;">GIRL</div>
    </div>
    <div style="font-size:32px; font-weight:600; line-height:1.22; margin-top:22px;">Code quality for<br>coding agents</div>
    <div style="font-size:21px; color:#c7b89d; margin-top:19px;">Grammar-Informed Refactoring Language</div>
  </div>
  <div style="display:flex; position:relative; flex-direction:column; width:568px;
      border:1px solid #745834; border-radius:16px; background:#11100d; overflow:hidden;">
    <div style="display:flex; align-items:center; gap:10px; padding:17px 22px;
        border-bottom:1px solid #46371f; background:#211a12;">
      <div style="width:9px; height:9px; border-radius:50%; background:#d7a84a;"></div>
      <div style="width:9px; height:9px; border-radius:50%; background:#9e783d;"></div>
      <div style="width:9px; height:9px; border-radius:50%; background:#604b31;"></div>
      <div style="font-family:monospace; font-size:15px; color:#c7b89d; margin-left:8px;">TERMINAL</div>
    </div>
    <div style="display:flex; flex-direction:column; gap:14px; padding:23px 25px 26px; font-family:monospace;">
      <div style="font-size:27px; font-weight:700; color:#b9ff66;">$ girl next</div>
      <div style="font-size:20px; color:#c7b89d;">1 location · 3 diagnostics</div>
      <div style="display:flex; align-items:center; gap:12px; font-size:21px; color:#f5efe2;">
        <span style="font-size:15px; font-weight:700; color:#f0c780; background:#342918; padding:4px 8px; border-radius:5px;">HIGH</span>
        <span>main.go:27 · processOrder</span>
      </div>
      <div style="font-size:20px; color:#c7b89d;">Extract helpers to reduce nesting</div>
    </div>
  </div>
</div>`;

const image = await render(header, { width, height, format: "png" });
await writeFile(new URL("../docs/readme-header.png", import.meta.url), image);
