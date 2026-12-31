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
		"content": `<style>.yy7rmlkkx {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M19 12L19 6C19 3.7909 17.2091 2 15 2L9 2C6.7909 2 5 3.7909 5 6L5 18C5 20.2091 6.7909 22 9 22M13.5 6L10.5 6M18 18.5C18 19.8807 16.8807 21 15.5 21C14.1193 21 13 19.8807 13 18.5C13 17.1193 14.1193 16 15.5 16C16.8807 16 18 17.1193 18 18.5ZM17.5 20.5L19 22");
}
</style><path class="yy7rmlkkx"/>`,
		"fallback": "keyline-icons:smartphone-search",
	});
}

export default Component;
