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

.r5fv37qrf {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M13 7a4 4 0 1 1-8 0a4 4 0 0 1 8 0m-.664 14H3a6 6 0 0 1 8.746-5.336a4.005 4.005 0 0 0 .422 5.168Z");
}

.x-0s5vsxs {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M5 7a4 4 0 1 0 8 0a4 4 0 0 0-8 0M3 21a6 6 0 0 1 8.711-5.354M15 18l2 2l4-4");
}
</style><g class="ft5dv1b6b"><path class="r5fv37qrf"/><path class="x-0s5vsxs"/></g>`,
		"fallback": "coolicons:user-check-corner-duotone-round",
	});
}

export default Component;
