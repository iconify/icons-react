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
		"content": `<style>.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.op6ru-bdt {
  d: path("M1 12L9 12M3.5 7L10.0718 7M3.5 17L10.0718 17");
}

.p9w7lgbnr {
  fill: currentColor;
  d: path("M23 12C23 15.3137 20.3137 18 17 18C13.6863 18 11 15.3137 11 12C11 8.6863 13.6863 6 17 6C20.3137 6 23 8.6863 23 12Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path class="p9w7lgbnr"/><path class="op6ru-bdt"/></g>`,
		"fallback": "keyline-icons:circle-speed-lines-sharp-fill",
	});
}

export default Component;
