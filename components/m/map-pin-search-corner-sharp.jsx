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
		"content": `<style>.xpkofobbf {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M9.747 20.828C6.78 18.776 3 14.86 3 10a7 7 0 1 1 14 0q0 .538-.06 1.061M8 9a2 2 0 1 0 3.999.001A2 2 0 0 0 8 9m12 11a2.828 2.828 0 1 1-4-4a2.828 2.828 0 0 1 4 4m0 0l2 2");
}
</style><path class="xpkofobbf"/>`,
		"fallback": "coolicons:map-pin-search-corner-sharp",
	});
}

export default Component;
