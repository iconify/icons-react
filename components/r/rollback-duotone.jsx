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
		"content": `<style>.twa-jvqos {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M21 20h-4a1 1 0 0 1-1-1v-4a1 1 0 0 0-1-1h-4a1 1 0 0 1-1-1V9a1 1 0 0 0-1-1H3m3-3L3 8l3 3");
}
</style><path class="twa-jvqos"/>`,
		"fallback": "coolicons:rollback-duotone",
	});
}

export default Component;
