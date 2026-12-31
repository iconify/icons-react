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
		"content": `<style>.sd64xtlaf {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M3 3h18v18H3Zm3 7h.01M6 14h.01M10 6h.01m-.51 4a.5.5 0 1 0 1 0a.5.5 0 0 0-1 0m.5 0h.01m-.51 4a.5.5 0 1 0 1 0a.5.5 0 0 0-1 0m.5 0h.01M10 18h.01M14 6h.01m-.51 4a.5.5 0 1 0 1 0a.5.5 0 0 0-1 0m.5 0h.01m-.51 4a.5.5 0 1 0 1 0a.5.5 0 0 0-1 0m.5 0h.01M14 18h.01M18 10h.01M18 14h.01");
}
</style><path class="sd64xtlaf"/>`,
		"fallback": "coolicons:background-blur-sharp",
	});
}

export default Component;
