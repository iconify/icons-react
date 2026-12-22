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
		"content": `<style>.a52qtcsgc {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M21 20h-3a2 2 0 0 1-2-2v-2a2 2 0 0 0-2-2h-2a2 2 0 0 1-2-2v-2a2 2 0 0 0-2-2H3m3-3L3 8l3 3");
}
</style><path class="a52qtcsgc"/>`,
		"fallback": "coolicons:rollback-duotone-round",
	});
}

export default Component;
