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
		"content": `<style>.ecjk341-k {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M12 14L5 14C3.3431 14 2 12.6569 2 11L2 5C2 3.3431 3.3431 2 5 2L15 2C16.6569 2 18 3.3431 18 5L18 6M10 14L10 18M8 18L12 18M18 10L20 10C21.1046 10 22 10.8954 22 12L22 20C22 21.1046 21.1046 22 20 22L18 22C16.8954 22 16 21.1046 16 20L16 12C16 10.8954 16.8954 10 18 10Z");
}
</style><path class="ecjk341-k"/>`,
		"fallback": "keyline-icons:monitor-smartphone",
	});
}

export default Component;
