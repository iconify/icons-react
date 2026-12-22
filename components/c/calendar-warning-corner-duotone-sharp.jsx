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
		"content": `<style>.bm1pvjb4m {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M14 21H4V5h16v6.126M4 9h16M8 3v2m8-2v2m2 10v3m0 3h.01");
}

.d9q3-hbiq {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M20 11.126h-.981A4.022 4.022 0 0 0 14 15v6H4V5h16Z");
}

.ft5dv1b6b {
  fill: none;
}
</style><g class="ft5dv1b6b"><path class="d9q3-hbiq"/><path class="bm1pvjb4m"/></g>`,
		"fallback": "coolicons:calendar-warning-corner-duotone-sharp",
	});
}

export default Component;
