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
		"content": `<style>.jy_2obc8l {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M3 12a9 9 0 1 0 18 0a9 9 0 0 0-18 0m4-2c.556-1.333 2.444-1.333 3 0m4 0c.556-1.333 2.444-1.333 3 0m-9 4a5.657 5.657 0 0 0 8 0");
}
</style><path class="jy_2obc8l"/>`,
		"fallback": "coolicons:face-smile-beam-sharp",
	});
}

export default Component;
