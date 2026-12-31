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
		"content": `<style>.hs9ztokdn {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M3 12L3 5C3 3.8954 3.8954 3 5 3L18 3L18 7L21 7L21 21L12 21M3 5C3 6.1046 3.8954 7 5 7L18 7M21 12L16 12L16 16L21 16M2.7071 14.7071L9.2929 21.2929M9.2929 14.7071L2.7071 21.2929");
}
</style><path class="hs9ztokdn"/>`,
		"fallback": "keyline-icons:wallet-x-sharp",
	});
}

export default Component;
