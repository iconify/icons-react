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
		"content": `<style>.apnqzi1dd {
  fill: var(--svg-color--fff, #fff);
  d: path("M23.67 13.11H30v7.16l-3.57 3.38v-4.71l-1.34 1.5a24 24 0 0 1-8.52 5.83a28 28 0 0 1-7.02 1.94a21 21 0 0 1-3.04-.04c-2.26-.44-4-1.75-4.28-3.16a6 6 0 0 1-.03-3.1a11 11 0 0 1 1.43-3.18a20 20 0 0 1 5.85-6.16a40 40 0 0 0-2.76 4.67a10 10 0 0 0-.91 2.73a2.4 2.4 0 0 0 .43 1.96a4.7 4.7 0 0 0 3.89 1.55a20 20 0 0 0 7.37-1.8A24 24 0 0 0 23.45 18l1.4-1.33l-4.6.05Z");
}

.gupmfccva {
  stop-color: var(--svg-color--6fc6f1, #6fc6f1);
}

.hztqlq69w {
  stop-color: var(--svg-color--60b9e7, #60b9e7);
}

.j7ipffbfk {
  stop-color: var(--svg-color--003453, #003453);
}

.mc4d2-bal {
  stop-color: var(--svg-color--beffff, #beffff);
}

.pzshcshtf {
  stop-color: var(--svg-color--66c1f0, #66c1f0);
}

.q20f7fi2d {
  stop-color: var(--svg-color--d8ffff, #d8ffff);
}

.r_n8bcctl {
  d: path("M29.1 16A12.46 12.46 0 1 1 16.64 3.54A12.46 12.46 0 0 1 29.1 16");
}

.tww641b0w {
  d: path("M29.52 13.6v6.46l-2.61 2.47v-4.86l-.84.95l-1.34 1.5a24 24 0 0 1-8.36 5.71a27 27 0 0 1-6.87 1.9c-.22.02-.7.04-1.23.04a14 14 0 0 1-1.67-.06c-2.02-.4-3.66-1.57-3.9-2.8A5.5 5.5 0 0 1 2.67 22a11 11 0 0 1 1.36-3a23 23 0 0 1 3.56-4.36a28 28 0 0 0-1.3 2.4a10 10 0 0 0-.95 2.87a3 3 0 0 0 .51 2.31a5.1 5.1 0 0 0 4.28 1.74a20 20 0 0 0 7.57-1.84a24 24 0 0 0 6.08-3.76l1.4-1.33l.9-.84h-1.24l-3.46.05l2.5-2.64zM9.47 12.57a20 20 0 0 0-5.85 6.15a11 11 0 0 0-1.43 3.2a6 6 0 0 0 .03 3.1c.3 1.41 2.03 2.72 4.29 3.16a14 14 0 0 0 1.75.07c.53 0 1.03 0 1.28-.03a28 28 0 0 0 7.02-1.94a24 24 0 0 0 8.53-5.84l1.34-1.5v4.7L30 20.28v-7.16h-6.33l-3.42 3.6l4.6-.03l-1.4 1.33a24 24 0 0 1-5.95 3.67a20 20 0 0 1-7.38 1.8a4.7 4.7 0 0 1-3.88-1.54a2.4 2.4 0 0 1-.43-1.96a10 10 0 0 1 .9-2.73a40 40 0 0 1 2.76-4.67Z");
}

.x7nt4nbis {
  stop-color: var(--svg-color--377fa7, #377fa7);
}

.yqs84hbup {
  stop-color: var(--svg-color--0f496a, #0f496a);
}
</style><defs><radialGradient id="SVGiqi3GbJu" cx="16.64" cy="16" r="12.46" gradientUnits="userSpaceOnUse"><stop offset="0" class="q20f7fi2d"/><stop offset=".34" class="gupmfccva"/><stop offset=".47" class="hztqlq69w"/><stop offset=".74" class="x7nt4nbis"/><stop offset="1" class="j7ipffbfk"/></radialGradient><linearGradient id="SVG1YjsicCL" x1="20.62" x2="11.59" y1="27" y2="11.35" gradientUnits="userSpaceOnUse"><stop offset="0" class="j7ipffbfk"/><stop offset=".78" class="yqs84hbup"/><stop offset=".89" class="pzshcshtf"/><stop offset="1" class="mc4d2-bal"/></linearGradient></defs><path fill="url(#SVGiqi3GbJu)" class="r_n8bcctl"/><path class="apnqzi1dd"/><path fill="url(#SVG1YjsicCL)" class="tww641b0w"/>`,
		"fallback": "vscode-icons:file-type-innosetup",
	});
}

export default Component;
