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
		"content": `<style>.bi4st1xcp {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M13 7a4 4 0 1 1-8 0a4 4 0 0 1 8 0M3 21a6 6 0 0 1 8.304-5.542a4.004 4.004 0 0 0 1.295 4.75c.251.186.399.48.401.792Z");
}

.ft5dv1b6b {
  fill: none;
}

.u1q8sdq7c {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M5 7a4 4 0 1 0 8 0a4 4 0 0 0-8 0M3 21a6 6 0 0 1 8.307-5.54M15 3a4 4 0 0 1 0 8m0 6h6");
}
</style><g class="ft5dv1b6b"><path class="bi4st1xcp"/><path class="u1q8sdq7c"/></g>`,
		"fallback": "coolicons:users-minus-corner-duotone-sharp",
	});
}

export default Component;
