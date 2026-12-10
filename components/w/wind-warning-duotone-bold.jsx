import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.nm1j_m59p {
  d: path("m12 2 9.5 16.5h-19Z");
}

.s0phu2bbs {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2-5px, 2.5px);
}

.su9t5qbqy {
  fill: currentColor;
  d: path("m12 2 9.5 16.5h-19Z");
  opacity: var(--svg-opacity--0-2, 0.2);
  stroke: none;
}

.ueb1r-kly {
  d: path("M5 15.5h14");
}

.wcux9_bhq {
  d: path("M7 11.5h10");
}
</style><g class="s0phu2bbs"><path class="su9t5qbqy"/><path class="nm1j_m59p"/><path class="wcux9_bhq"/><path class="ueb1r-kly"/></g>`,
		"fallback": "iconmind:wind-warning-duotone-bold",
	});
}

export default Component;
