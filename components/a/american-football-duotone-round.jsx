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
		"content": `<style>.btjf0wykn {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M18 3a3 3 0 0 1 3 3v4c0 6.075-4.925 11-11 11H6a3 3 0 0 1-3-3v-4C3 7.925 7.925 3 14 3Z");
}

.ft5dv1b6b {
  fill: none;
}

.gcxjc1b9r {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M14 3h4a3 3 0 0 1 3 3v4c0 6.075-4.925 11-11 11H6a3 3 0 0 1-3-3v-4C3 7.925 7.925 3 14 3m0 0l7 7M3 14l7 7m-1-6l6-6m-6 3l3 3m0-6l3 3");
}
</style><g class="ft5dv1b6b"><path class="btjf0wykn"/><path class="gcxjc1b9r"/></g>`,
		"fallback": "coolicons:american-football-duotone-round",
	});
}

export default Component;
