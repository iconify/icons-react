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
		"content": `<style>.hrb8kvb6z {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M2 3L20 3L13 11.5001L13 19L9 21L9 11.5001L2 3ZM17 12.5L23 12.5M17 16.5L22 16.5M17 20.5L21 20.5");
}
</style><path class="hrb8kvb6z"/>`,
		"fallback": "keyline-icons:filter-sort-sharp",
	});
}

export default Component;
