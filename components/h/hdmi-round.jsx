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
		"content": `<style>.a2h-onbpr {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M12 7h7a2 2 0 0 1 2 2v1.394a2 2 0 0 1-.336 1.11l-3.07 4.605A2 2 0 0 1 15.93 17H8.07a2 2 0 0 1-1.664-.89l-3.07-4.606A2 2 0 0 1 3 10.394V9a2 2 0 0 1 2-2zm-4 4h8");
}
</style><path class="a2h-onbpr"/>`,
		"fallback": "coolicons:hdmi-round",
	});
}

export default Component;
