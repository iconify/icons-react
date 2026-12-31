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
		"content": `<style>.hjdqz0bqg {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("m12 3l8 7v11H4V10zm0 8q1.5 1 3 1v1c0 2-1 3-3 4c-2-1-3-2-3-4v-1q1.5 0 3-1");
}
</style><path class="hjdqz0bqg"/>`,
		"fallback": "coolicons:house-shield-sharp",
	});
}

export default Component;
