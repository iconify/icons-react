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
		"content": `<style>.u8nn1gb8s {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("m4 17l-1-3h18l-1 3M7 9l2 5M7 9l6 1m-1-3l4 12M2 20c.5.5 1 1 2 1c2 0 2-2 4-2s2 2 4 2s2-2 4-2s2 2 4 2c1 0 1.5-.5 2-1M5 4a1 1 0 1 0 2 0a1 1 0 0 0-2 0");
}
</style><path class="u8nn1gb8s"/>`,
		"fallback": "coolicons:rowing-sharp",
	});
}

export default Component;
