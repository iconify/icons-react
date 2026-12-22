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
		"content": `<style>.z3_9k3bbf {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M11.126 19H3V5h18v8M3 9h18M7 15h4m4 2h6");
}
</style><path class="z3_9k3bbf"/>`,
		"fallback": "coolicons:credit-card-minus-corner-sharp",
	});
}

export default Component;
