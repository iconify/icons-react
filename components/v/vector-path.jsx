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
		"content": `<style>.vsbmmoull {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M18 2L21 2C21.5523 2 22 2.4477 22 3L22 6C22 6.5523 21.5523 7 21 7L18 7C17.4477 7 17 6.5523 17 6L17 3C17 2.4477 17.4477 2 18 2ZM3 17L6 17C6.5523 17 7 17.4477 7 18L7 21C7 21.5523 6.5523 22 6 22L3 22C2.4477 22 2 21.5523 2 21L2 18C2 17.4477 2.4477 17 3 17ZM17 4.5L8.5 4.5C6.2909 4.5 4.5 6.2909 4.5 8.5L4.5 17");
}
</style><path class="vsbmmoull"/>`,
		"fallback": "keyline-icons:vector-path",
	});
}

export default Component;
