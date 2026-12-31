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
		"content": `<style>.k12z7ebsq {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M5 15a2 2 0 0 1 2-2h10a2 2 0 1 1 0 4H7a2 2 0 0 1-2-2m2 2v4m10-4v4M7 13l.82-8.199A2 2 0 0 1 9.81 3h4.38a2 2 0 0 1 1.99 1.801L17 13");
}
</style><path class="k12z7ebsq"/>`,
		"fallback": "coolicons:chair",
	});
}

export default Component;
