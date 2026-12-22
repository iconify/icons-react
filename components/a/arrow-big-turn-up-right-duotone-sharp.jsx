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

.lsxaf93ca {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M11 14c-3 0-6 4-8 7c1-8 3-13 8-13h2V3l8 8l-8 8v-5Z");
}

.q3cnkesxd {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M3 21c2-3 5-7 8-7h2v5l8-8l-8-8v5h-2c-5 0-7 5-8 13");
}
</style><g class="ft5dv1b6b"><path class="lsxaf93ca"/><path class="q3cnkesxd"/></g>`,
		"fallback": "coolicons:arrow-big-turn-up-right-duotone-sharp",
	});
}

export default Component;
