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
		"content": `<style>.be3mdacdn {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M3 5h12a4 4 0 0 1 4 4v4h-6v-3a1 1 0 0 0-1-1H3zm0-2v8m8 2h10M4 21c2 0 2-2 4-2s2 2 4 2s2-2 4-2s2 2 4 2");
}

.ft5dv1b6b {
  fill: none;
}

.t83tqh-ox {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M3 5h12a4 4 0 0 1 4 4v4h-6v-3a1 1 0 0 0-1-1H3Z");
}
</style><g class="ft5dv1b6b"><path class="t83tqh-ox"/><path class="be3mdacdn"/></g>`,
		"fallback": "coolicons:waste-water-duotone-round",
	});
}

export default Component;
