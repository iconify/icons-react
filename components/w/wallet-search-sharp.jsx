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
		"content": `<style>.zswop3bea {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M3 12L3 5C3 3.8954 3.8954 3 5 3L18 3L18 7L21 7L21 21L12 21M3 5C3 6.1046 3.8954 7 5 7L18 7M21 12L16 12L16 16L21 16M8 17.5C8 18.8807 6.8807 20 5.5 20C4.1193 20 3 18.8807 3 17.5C3 16.1193 4.1193 15 5.5 15C6.8807 15 8 16.1193 8 17.5ZM7.2678 19.2678L9.2929 21.2929");
}
</style><path class="zswop3bea"/>`,
		"fallback": "keyline-icons:wallet-search-sharp",
	});
}

export default Component;
