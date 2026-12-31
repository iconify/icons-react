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
		"content": `<style>.bcxj3cabs {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M11 10h2l4 7h-3v4h-4v-4H7zm-1-5a2 2 0 1 0 4 0a2 2 0 0 0-4 0");
}
</style><path class="bcxj3cabs"/>`,
		"fallback": "coolicons:woman-sharp",
	});
}

export default Component;
