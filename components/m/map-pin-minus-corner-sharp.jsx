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
		"content": `<style>.h4-x5wb7h {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M11.911 19.541A19 19 0 0 1 10 21c-3-2-7-6-7-11a7 7 0 1 1 14 0c0 .945-.143 1.855-.395 2.722M8 9a2 2 0 1 0 3.999.001A2 2 0 0 0 8 9m7 8h6");
}
</style><path class="h4-x5wb7h"/>`,
		"fallback": "coolicons:map-pin-minus-corner-sharp",
	});
}

export default Component;
