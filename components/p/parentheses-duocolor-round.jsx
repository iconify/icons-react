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
		"content": `<style>.pkrij93cy {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M7 17A5.667 5.667 0 0 1 7 7m10 0a5.667 5.667 0 0 1 0 10");
}
</style><path class="pkrij93cy"/>`,
		"fallback": "coolicons:parentheses-duocolor-round",
	});
}

export default Component;
