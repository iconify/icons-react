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

.hks6gsbvm {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M15 13a3.997 3.997 0 0 0-3.874 5.018V19H3V5h18v8Z");
}

.z3y04qbhs {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M11.126 19H3V5h18v8M3 5l6 6h6l6-6m-6 12h6");
}
</style><g class="ft5dv1b6b"><path class="hks6gsbvm"/><path class="z3y04qbhs"/></g>`,
		"fallback": "coolicons:mail-minus-corner-duotone-sharp",
	});
}

export default Component;
