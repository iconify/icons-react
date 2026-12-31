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
		"content": `<style>.jcuc4z4hb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M4 12L4 11C4 9.0454 4.7009 7.2546 5.8651 5.8651M8.0669 4.032C9.2283 3.375 10.5704 3 12 3C16.4183 3 20 6.5817 20 11L20 12M16 16L2 16L2 12L12 12M16.6569 12L22 12L22 17M4 16L4 21L20 21L20 20M1.7071 1.7071L22.2929 22.2929");
}
</style><path class="jcuc4z4hb"/>`,
		"fallback": "keyline-icons:hamburger-off-sharp",
	});
}

export default Component;
