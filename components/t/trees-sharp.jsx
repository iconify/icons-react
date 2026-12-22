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
		"content": `<style>.bye7ehupv {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("m8 5l4 6h-2l3 6H3l3-6H4zm0 12v4m6-15l2-3l5 7h-3l3 7h-4m0 0v4");
}
</style><path class="bye7ehupv"/>`,
		"fallback": "coolicons:trees-sharp",
	});
}

export default Component;
