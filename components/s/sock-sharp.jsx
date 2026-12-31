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
		"content": `<style>.q-3h1tzik {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M13 7v2l4 4c4 4-2 10-6 6l-6-6V7m0 0V3h8v4Z");
}
</style><path class="q-3h1tzik"/>`,
		"fallback": "coolicons:sock-sharp",
	});
}

export default Component;
