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
		"content": `<style>.r584gxbuo {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M4.5 3C5.8807 3 7 4.1193 7 5.5C7 6.8807 5.8807 8 4.5 8C3.1193 8 2 6.8807 2 5.5C2 4.1193 3.1193 3 4.5 3ZM4.5 16C5.8807 16 7 17.1193 7 18.5C7 19.8807 5.8807 21 4.5 21C3.1193 21 2 19.8807 2 18.5C2 17.1193 3.1193 16 4.5 16ZM4.5 8L4.5 16M11 3.5L23 3.5M11 7.5L19 7.5M11 16.5L23 16.5M11 20.5L19 20.5");
}
</style><path class="r584gxbuo"/>`,
		"fallback": "keyline-icons:list-timeline-sharp",
	});
}

export default Component;
