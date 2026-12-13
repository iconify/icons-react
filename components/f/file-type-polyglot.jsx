import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":32,"height":32};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.c_8dpkbph {
  stop-color: var(--svg-color--005400, #005400);
}

.cacgzbcsq {
  stop-color: var(--svg-color--0050ac, #0050ac);
}

.f0b5ugb_g {
  d: path("M4 22v6c0 1.1.9 2 2 2h18a2 2 0 0 0 2-2v-6z");
}

.fer5l6ykp {
  stop-color: var(--svg-color--a35cff, #a35cff);
}

.fysz_t9nj {
  stop-color: var(--svg-color--e25a01, #e25a01);
}

.g8blxtbqk {
  fill: none;
  d: path("M4.5 28v-5.5h21V28c0 .82-.68 1.5-1.5 1.5H6A1.5 1.5 0 0 1 4.5 28z");
}

.hcgy82wgb {
  stop-color: var(--svg-color--d70a0a, #d70a0a);
}

.ieq5mhbns {
  d: path("M25 4h2a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1h-2z");
}

.iqnkk5ibg {
  stop-color: var(--svg-color--ba3200, #ba3200);
}

.jkq1btb-j {
  stop-color: var(--svg-color--0078d4, #0078d4);
}

.myz5webmr {
  d: path("M26 5v19a2 2 0 0 1-2 2H6a2 2 0 0 0-2 2V5a3 3 0 0 1 3-3h16a3 3 0 0 1 3 3");
}

.p_qts-b_r {
  stop-opacity: 0.3;
}

.tgpiixb9l {
  stop-opacity: 0.35;
}

.u2udrybdu {
  stop-color: var(--svg-color--107c10, #107c10);
}

.uaqhvo7ei {
  stop-color: var(--svg-color--4931de, #4931de);
}

.ujgh83b7j {
  width: 13.5px;
  height: 4.5px;
  x: 8.5px;
  y: 6px;
  fill: var(--svg-color--fff, #fff);
  rx: 1px;
}

.vfnrs7--n {
  stop-color: var(--svg-color--d7d4d4, #d7d4d4);
}

.vit4ppblh {
  stop-color: var(--svg-color--a50000, #a50000);
}

.y1k4yzy2d {
  stop-color: var(--svg-color--eae8e8, #eae8e8);
}
</style><defs><linearGradient id="SVGFhSk7cWL" x1="27" x2="25" gradientUnits="userSpaceOnUse"><stop class="jkq1btb-j"/><stop offset="1" class="cacgzbcsq"/></linearGradient><linearGradient id="SVGWUmsEeCx" href="#SVGFhSk7cWL"><stop class="u2udrybdu"/><stop offset="1" class="c_8dpkbph"/></linearGradient><linearGradient id="SVGx4X5Zcps" href="#SVGFhSk7cWL"><stop class="fysz_t9nj"/><stop offset="1" class="iqnkk5ibg"/></linearGradient><linearGradient id="SVGcXUjZdAL" href="#SVGFhSk7cWL"><stop class="hcgy82wgb"/><stop offset=".73" class="vit4ppblh"/></linearGradient><linearGradient id="SVGD4kAFcao" x1="21" x2="18" y1="22" y2="24" href="#SVGFhSk7cWL"><stop class="vfnrs7--n"/><stop offset="1" class="y1k4yzy2d"/></linearGradient><linearGradient id="SVG0GMw9cqf" x2="27" y1="22" y2="30" href="#SVGFhSk7cWL"><stop class="tgpiixb9l"/><stop offset="1" class="p_qts-b_r"/></linearGradient><linearGradient id="SVG2NmwCbUx" x1="4" x2="26" y2="30" href="#SVGFhSk7cWL"><stop class="fer5l6ykp"/><stop offset="1" class="uaqhvo7ei"/></linearGradient></defs><g fill="url(#SVGcXUjZdAL)"><path id="SVGEL8nodPG" class="ieq5mhbns"/></g><use y="6" fill="url(#SVGx4X5Zcps)" href="#SVGEL8nodPG"/><use y="12" fill="url(#SVGWUmsEeCx)" href="#SVGEL8nodPG"/><use y="18" fill="url(#SVGFhSk7cWL)" href="#SVGEL8nodPG"/><path fill="url(#SVGD4kAFcao)" class="f0b5ugb_g"/><path stroke="url(#SVG0GMw9cqf)" class="g8blxtbqk"/><path fill="url(#SVG2NmwCbUx)" class="myz5webmr"/><rect class="ujgh83b7j"/>`,
		"fallback": "vscode-icons:file-type-polyglot",
	});
}

export default Component;
