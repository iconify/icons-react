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
		"content": `<style>.u2hb-c_gr {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M7 12C6 9 6 6 7 4c2 1 4 3 5 5c1-2 3-4 5-5c1 2 1 5 0 8s-2 6-5 8c-3-2-4-5-5-8m5-3v11m5-8c1-1 2-2 4-2c0 6-4 10-9 10s-9-4-9-10c2 0 3 1 4 2");
}
</style><path class="u2hb-c_gr"/>`,
		"fallback": "coolicons:lotus-sharp",
	});
}

export default Component;
