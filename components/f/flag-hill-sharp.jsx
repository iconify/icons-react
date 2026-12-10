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
		"content": `<style>.yk8z4wbvo {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M2 21C5.0144 15.6667 8.3477 13 12 13C15.6523 13 18.9856 15.6667 22 21ZM12 3L21 6L12 9L12 3ZM12 3L12 13");
}
</style><path class="yk8z4wbvo"/>`,
		"fallback": "keyline-icons:flag-hill-sharp",
	});
}

export default Component;
