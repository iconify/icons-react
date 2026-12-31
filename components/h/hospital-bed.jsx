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
		"content": `<style>.e645p5_5l {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M3 7v14m0-10h16a2 2 0 0 1 2 2v8M3 18h18M7 11v7m7-15v4m-2-2h4");
}
</style><path class="e645p5_5l"/>`,
		"fallback": "coolicons:hospital-bed",
	});
}

export default Component;
