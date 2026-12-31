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
		"content": `<style>.p1ornjv3l {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("m10 7l3-3l7 3l-7 7zM8 21l-3-8l5-6M4 21h9");
}
</style><path class="p1ornjv3l"/>`,
		"fallback": "coolicons:desk-lamp-sharp",
	});
}

export default Component;
