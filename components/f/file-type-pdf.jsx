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
		"content": `<style>.cj6l-mbzs {
  fill: var(--svg-color--f91d0a, #f91d0a);
  d: path("M15.82 19.86c.47-.92 1-1.95 1.42-2.98l.17-.4c-.56-2.12-.89-3.81-.6-4.9a.8.8 0 0 1 .77-.46h.26c.48 0 .7.6.73.85a4 4 0 0 1-.14 1.07a3 3 0 0 0-.16-1.1q-.31-.66-.56-.74a.5.5 0 0 0-.2.4a6 6 0 0 0-.08.95a11 11 0 0 0 .44 2.72l.14-.44l.43-1.69s-.1 1.96-.23 2.55l-.09.37a8.6 8.6 0 0 0 2.14 3.35a7 7 0 0 0 1.24.86a17 17 0 0 1 2.52-.2a3 3 0 0 1 1.93.44a.7.7 0 0 1 .22.49l-.04.28c0-.05 0-.3-.76-.55a9 9 0 0 0-3.08-.04c1.57.77 3.1 1.15 3.58.92a1 1 0 0 0 .26-.26a3 3 0 0 1-.15.5a1 1 0 0 1-.37.24c-.77.2-2.76-.26-4.49-1.25a37 37 0 0 0-5.77 1.37c-1.67 2.94-2.93 4.28-3.96 3.77l-.37-.2a.4.4 0 0 1-.14-.47c.11-.58.85-1.46 2.32-2.34c.16-.1.86-.47.86-.47s-.52.51-.65.6c-1.17.97-2.03 2.18-2.01 2.65v.04c1-.14 2.5-2.17 4.42-5.94m.6.31l-.92 1.69a25 25 0 0 1 4.97-1.41l-.63-.48a9 9 0 0 1-2.1-2.73a23 23 0 0 1-1.32 2.94");
}

.ej62-1ltz {
  stop-color: var(--svg-color--5e0000, #5e0000);
}

.eywy9vyph {
  stop-color: var(--svg-color--a00000, #a00000);
}

.f0qr4oo9q {
  stroke: var(--svg-color--c8c8c8, #c8c8c8);
  stroke-width: var(--svg-stroke-width--0-5px, 0.5px);
}

.fbnsook5f {
  stroke: var(--svg-color--000, #000);
  stroke-width: var(--svg-stroke-width--0-3px, 0.3px);
  opacity: var(--svg-opacity--0-6, 0.6);
}

.g-co4mcxv {
  stop-color: var(--svg-color--ae0000, #ae0000);
}

.ii89nub7m {
  stop-color: var(--svg-color--e70000, #e70000);
}

.ilwnqgbrm {
  stop-color: var(--svg-color--c8c8c8, #c8c8c8);
}

.j7-a4fpsl {
  fill: var(--svg-color--000, #000);
  d: path("M9.06 3.16h11.6a32 32 0 0 1 7.53 7.54v17.84H9.06Z");
}

.nchlvl3df {
  d: path("M21.34 11.1H3.44V4.62h17.9Zm-.64-5.84H4.08v5.2H20.7Z");
}

.ni6ewsbmj {
  d: path("M3.75 5h17.3v5.8H3.75z");
}

.qpn8ndy_m {
  stop-color: var(--svg-color--8a0000, #8a0000);
}

.tlfnspbae {
  stop-color: var(--svg-color--e1e1e1, #e1e1e1);
}

.u03vvdokc {
  fill: var(--svg-color--c8c8c8, #c8c8c8);
  d: path("M3.34 4.5h18.1v6.7H3.34z");
}

.v-nun7bmz {
  d: path("M3.54 4.83h17.97v6.35H3.5z");
  opacity: var(--svg-opacity--0-3, 0.3);
}

.vc--wpv5i {
  stop-color: var(--svg-color--fff, #fff);
}

.vilbgv48x {
  stop-color: var(--svg-color--fa0000, #fa0000);
}

.xmm8mt6-t {
  fill: var(--svg-color--000, #000);
  d: path("M20.66 3.16a32 32 0 0 1 7.5 7.5a6.8 6.8 0 0 0-5.3-2a6 6 0 0 0-2.2-5.5");
}

.y5pujsh_l {
  stroke: none;
  opacity: var(--svg-opacity--0-75, 0.75);
}

.zv-i6fb7v {
  fill: var(--svg-color--fff9f9, #fff9f9);
  d: path("M8.26 5.8h1.26a1.1 1.1 0 0 1 .86.35a1.3 1.3 0 0 1 .3.94a1.4 1.4 0 0 1-.3.94a1.1 1.1 0 0 1-.86.33h-.5V9.7h-.76zm.76.75v1.1h.42a.4.4 0 0 0 .34-.16a.6.6 0 0 0 .12-.4a.6.6 0 0 0-.12-.4a.4.4 0 0 0-.34-.14h-.4m2.93.03v2.37h.3a1 1 0 0 0 .68-.3a1.4 1.4 0 0 0 .24-.89a1.4 1.4 0 0 0-.24-.88a1 1 0 0 0-.7-.3h-.3m-.74-.76h.8a3 3 0 0 1 1 .12a1.3 1.3 0 0 1 .55.43a2 2 0 0 1 .3.61a3 3 0 0 1 .1.8a3 3 0 0 1-.1.77a2 2 0 0 1-.3.6a1.3 1.3 0 0 1-.57.43a3 3 0 0 1-1 .12h-.79V5.8m3.35 0h2.05v.78h-1.29v.72h1.21v.76h-1.21v1.65h-.76z");
}
</style><defs><linearGradient id="SVG9537fbaQ" x1="14.65" x2="21.72" y1="23.04" y2="10.26" gradientUnits="userSpaceOnUse"><stop class="vc--wpv5i"/><stop offset="1" class="tlfnspbae"/></linearGradient><linearGradient id="SVGg2DW1OnA" x1="23.56" x2="24.64" y1="7.73" y2="6.73" gradientUnits="userSpaceOnUse"><stop class="vc--wpv5i"/><stop offset="1" class="ilwnqgbrm"/></linearGradient><linearGradient id="SVGA6asEvgQ" x1="14.06" x2="10.71" y1="13.03" y2="2.71" gradientUnits="userSpaceOnUse"><stop offset=".13" class="qpn8ndy_m"/><stop offset=".4" class="eywy9vyph"/><stop offset=".87" class="vilbgv48x"/></linearGradient><linearGradient id="SVG6NOIecvj" x1="14.2" x2="10.58" y1="13.44" y2="2.3" gradientUnits="userSpaceOnUse"><stop offset=".32" class="ej62-1ltz"/><stop offset=".62" class="g-co4mcxv"/><stop offset="1" class="ii89nub7m"/></linearGradient><filter id="SVGjgGxNdVJ" width="120%" height="120%" x="-10%" y="-10%"><feGaussianBlur stdDeviation=".2"/></filter><filter id="SVGglLFcesn" width="140%" height="140%" x="-20%" y="-20%"><feGaussianBlur stdDeviation=".25"/></filter><filter id="SVGhfK2nbdZ" width="120%" height="140%" x="-10%" y="-20%"><feGaussianBlur stdDeviation=".08"/></filter><path id="SVGAG7jueUq" class="j7-a4fpsl"/><path id="SVGDE1XGddX" class="xmm8mt6-t"/><g id="SVG1obJtboh"><use filter="url(#SVGjgGxNdVJ)" href="#SVGAG7jueUq" transform="translate(.03 .3)" class="fbnsook5f"/><g class="f0qr4oo9q"><use fill="url(#SVG9537fbaQ)" href="#SVGAG7jueUq"/><use filter="url(#SVGglLFcesn)" href="#SVGDE1XGddX" transform="matrix(.8026 0 0 .831 5 1.36)" class="y5pujsh_l"/><use fill="url(#SVGg2DW1OnA)" href="#SVGDE1XGddX"/></g><path class="u03vvdokc"/><path class="cj6l-mbzs"/><path filter="url(#SVGhfK2nbdZ)" class="v-nun7bmz"/><path fill="url(#SVGA6asEvgQ)" class="ni6ewsbmj"/><path fill="url(#SVG6NOIecvj)" class="nchlvl3df"/><path class="zv-i6fb7v"/></g></defs><use href="#SVG1obJtboh" transform="translate(-.74 -.9)scale(1.046)"/>`,
		"fallback": "vscode-icons:file-type-pdf",
	});
}

export default Component;
