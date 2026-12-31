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
		"content": `<style>.g2m9wl0jr {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M6 22L6 9C6.1667 12 8.2 18 15 18M6 9C7.6569 9 9 7.6569 9 6C9 4.3431 7.6569 3 6 3C4.3431 3 3 4.3431 3 6C3 7.6569 4.3431 9 6 9ZM18 21C19.6569 21 21 19.6569 21 18C21 16.3431 19.6569 15 18 15C16.3431 15 15 16.3431 15 18C15 19.6569 16.3431 21 18 21ZM14.7071 2.7071L21.2929 9.2929M21.2929 2.7071L14.7071 9.2929");
}
</style><path class="g2m9wl0jr"/>`,
		"fallback": "keyline-icons:git-branch-x-sharp",
	});
}

export default Component;
