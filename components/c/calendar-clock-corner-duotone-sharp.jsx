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
		"content": `<style>.ft5dv1b6b {
  fill: none;
}

.izuz1887m {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M10.25 21H4V5h16v4M4 9h16M8 3v2m8-2v2m-2 13a4 4 0 1 0 8 0a4 4 0 0 0-8 0m4-1v1h1");
}

.ya2c42b2u {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("m20 9l-1 .012l-3.672 1.441a8.01 8.01 0 0 0-5.078 9.561V21H4V5h16Z");
}
</style><g class="ft5dv1b6b"><path class="ya2c42b2u"/><path class="izuz1887m"/></g>`,
		"fallback": "coolicons:calendar-clock-corner-duotone-sharp",
	});
}

export default Component;
