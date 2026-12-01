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
		"content": `<style>.a79hy9bap {
  fill: var(--svg-color--7aa1dc, #7aa1dc);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21Zm0 18.7H6.6V11.8h20.8Zm0-14.5h-8.2l1.1-2.1h7.1Z");
}

.c5j5o1ble {
  cx: 14.78px;
  cy: 8.6px;
  fill: var(--svg-color--ffee48, #ffee48);
  rx: 14.78px;
  ry: 8.6px;
}

.ekv0__b5m {
  cx: 20.93px;
  cy: 22.07px;
  fill: var(--svg-color--fbbc04, #fbbc04);
  rx: 20.93px;
  ry: 22.07px;
}

.g_y6nlbcl {
  cx: 14.21px;
  cy: 16.72px;
  fill: var(--svg-color--ffe432, #ffe432);
  rx: 14.21px;
  ry: 16.72px;
}

.h0vmvrb_f {
  fill: var(--svg-color--7aa1dc, #7aa1dc);
  d: path("M25.7 13.7H.5l3.8 12.8h25.2z");
}

.jsyzlbbcf {
  fill: var(--svg-color--00b95c, #00b95c);
}

.m6s5rzbpd {
  cx: 66.46px;
  cy: 24.98px;
  fill: var(--svg-color--3186ff, #3186ff);
  rx: 18.09px;
  ry: 17.42px;
}

.pskq3zb8x {
  cx: 27.05px;
  cy: 2.55px;
  fill: var(--svg-color--fc413d, #fc413d);
  rx: 18.39px;
  ry: 18.8px;
}

.pxbe7ccsg {
  fill: none;
  stroke-width: var(--svg-stroke-width--2-54px, 2.54px);
}

.t2dr5ab4i {
  cx: 24.13px;
  cy: 22.29px;
  fill: var(--svg-color--3186ff, #3186ff);
  rx: 24.13px;
  ry: 22.29px;
}

.t8rhfebcf {
  cx: 18.84px;
  cy: 20.74px;
  rx: 18.84px;
  ry: 20.74px;
}

.vck6-bsbd {
  fill: var(--svg-color--fff, #fff);
  d: path("M57.07 28.61q-7.4-3.18-12.95-8.73T35.4 6.93a38 38 0 0 1-1.97-5.82A1.46 1.46 0 0 0 32 .01c-.67 0-1.25.45-1.42 1.1a38 38 0 0 1-1.97 5.82q-3.19 7.4-8.73 12.95T6.93 28.6a38 38 0 0 1-5.82 1.97A1.46 1.46 0 0 0 0 32c0 .67.46 1.25 1.11 1.42a38 38 0 0 1 5.82 1.97q7.4 3.18 12.95 8.73t8.73 12.95a38 38 0 0 1 1.97 5.82a1.47 1.47 0 0 0 2.84 0a38 38 0 0 1 1.97-5.82q3.19-7.4 8.73-12.95t12.95-8.73a38 38 0 0 1 5.82-1.97A1.46 1.46 0 0 0 64 32c0-.67-.46-1.25-1.11-1.42a38 38 0 0 1-5.82-1.97");
}

.y1pr5yt5m {
  cx: 27.59px;
  cy: 17.15px;
  fill: var(--svg-color--fc413d, #fc413d);
  rx: 27.59px;
  ry: 17.15px;
}

.yipsyh6_p {
  cx: 19.22px;
  cy: 24.9px;
  rx: 19.22px;
  ry: 24.9px;
}

.zwhjo638s {
  fill: var(--svg-color--749bff, #749bff);
  d: path("M54.23-2.3c2.79 3.8-.8 11.18-8.02 16.5c-7.23 5.3-15.35 6.53-18.14 2.73s.8-11.18 8.02-16.5c7.22-5.3 15.34-6.53 18.14-2.73");
}
</style><defs><path id="SVGgd5QudWF" class="vck6-bsbd"/></defs><path class="a79hy9bap"/><path class="h0vmvrb_f"/><g transform="translate(-.6 -.72)"><defs><filter id="SVGA8iNydaf" width="38.87" height="42.76" x="-19.62" y="12.9" color-interpolation-filters="sRGB" filterUnits="userSpaceOnUse"><feGaussianBlur stdDeviation="2.46"/></filter><filter id="SVGTltEMCMp" width="84.35" height="85.16" x="-15.12" y="-40.03" color-interpolation-filters="sRGB" filterUnits="userSpaceOnUse"><feGaussianBlur stdDeviation="11.89"/></filter><filter id="SVG7QgfOeEN" width="78.92" height="90.22" x="-20.77" y="11.48" color-interpolation-filters="sRGB" filterUnits="userSpaceOnUse"><feGaussianBlur stdDeviation="10.11"/></filter><filter id="SVGZO0o4byV" width="74.61" height="73.27" x="29.16" y="-11.66" color-interpolation-filters="sRGB" filterUnits="userSpaceOnUse"><feGaussianBlur stdDeviation="9.61"/></filter><filter id="SVGrbp7jbcF" width="77.54" height="78.15" x="-38.29" y="-16.27" color-interpolation-filters="sRGB" filterUnits="userSpaceOnUse"><feGaussianBlur stdDeviation="8.71"/></filter><filter id="SVGOhA4Vbko" width="78.22" height="76.9" x="7.78" y="-6.1" color-interpolation-filters="sRGB" filterUnits="userSpaceOnUse"><feGaussianBlur stdDeviation="7.78"/></filter><filter id="SVG7QXpvl4W" width="55.88" height="51.48" x="13.21" y="-18.43" color-interpolation-filters="sRGB" filterUnits="userSpaceOnUse"><feGaussianBlur stdDeviation="6.96"/></filter><filter id="SVGpGcWCcow" width="70.2" height="68.67" x="-15.47" y="-31.03" color-interpolation-filters="sRGB" filterUnits="userSpaceOnUse"><feGaussianBlur stdDeviation="5.88"/></filter><filter id="SVGaoZ6GdhK" width="55.14" height="51.26" x="-14.17" y="20.47" color-interpolation-filters="sRGB" filterUnits="userSpaceOnUse"><feGaussianBlur stdDeviation="7.27"/></filter><mask id="SVGkW8krGWY" width="64" height="64" x="0" y="0" maskUnits="userSpaceOnUse"><use href="#SVGgd5QudWF"/></mask></defs><g mask="url(#SVGkW8krGWY)" transform="translate(8.4 8.52)scale(.3448)" class="pxbe7ccsg"><use href="#SVGgd5QudWF"/><g filter="url(#SVGA8iNydaf)"><ellipse transform="rotate(19.55 -43.96 -16.27)" class="g_y6nlbcl"/></g><g filter="url(#SVGTltEMCMp)"><ellipse class="pskq3zb8x"/></g><g filter="url(#SVG7QgfOeEN)" class="jsyzlbbcf"><ellipse transform="rotate(-2.8 667.58 51.7)" class="yipsyh6_p"/><ellipse transform="rotate(-31.32 81.17 36.48)" class="t8rhfebcf"/></g><g filter="url(#SVGZO0o4byV)"><ellipse class="m6s5rzbpd"/></g><g filter="url(#SVGrbp7jbcF)"><ellipse transform="rotate(37.25 9.62 -7.9)" class="ekv0__b5m"/></g><g filter="url(#SVGOhA4Vbko)"><ellipse transform="rotate(34.51 19.32 63.96)" class="t2dr5ab4i"/></g><g filter="url(#SVG7QXpvl4W)"><path class="zwhjo638s"/></g><g filter="url(#SVGpGcWCcow)"><ellipse transform="rotate(-42.85 5.97 20.37)" class="y1pr5yt5m"/></g><g filter="url(#SVGaoZ6GdhK)"><ellipse transform="rotate(35.6 -44.34 25.2)" class="c5j5o1ble"/></g></g></g>`,
		"fallback": "vscode-icons:folder-type-gemini-opened",
	});
}

export default Component;
