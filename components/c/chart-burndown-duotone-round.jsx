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
		"content": `<style>.d60dbgbma {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M7 7h2.868a2 2 0 0 1 1.715.971l1.834 3.058a2 2 0 0 0 1.715.971h.632a2 2 0 0 1 1.789 1.106L21 20M3 4v12a4 4 0 0 0 4 4h14");
}
</style><path class="d60dbgbma"/>`,
		"fallback": "coolicons:chart-burndown-duotone-round",
	});
}

export default Component;
