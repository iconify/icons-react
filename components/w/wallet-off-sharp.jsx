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
		"content": `<style>.osmpcm14i {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M7.6569 3L18 3L18 7L21 7L21 16.3431M21 21L3 21L3 5C3 4.4477 3.2239 3.9477 3.5858 3.5858M3 5C3 6.1046 3.8954 7 5 7L7 7M11.6569 7L18 7M21 12L16.6569 12M1.7071 1.7071L22.2929 22.2929");
}
</style><path class="osmpcm14i"/>`,
		"fallback": "keyline-icons:wallet-off-sharp",
	});
}

export default Component;
