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
		"content": `<style>.qnjaeortu {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M12 2L22 12L12 22L2 12L12 2ZM7.2426 12L16.7574 12M12 7.2426L12 16.7574");
}
</style><path class="qnjaeortu"/>`,
		"fallback": "keyline-icons:diamond-plus-sharp",
	});
}

export default Component;
