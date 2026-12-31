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
		"content": `<style>.n14hw_1ud {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("m14 7l3 9l-5 5l-5-5l3-9m0 0L8 3h8l-2 4Z");
}
</style><path class="n14hw_1ud"/>`,
		"fallback": "coolicons:tie-sharp",
	});
}

export default Component;
