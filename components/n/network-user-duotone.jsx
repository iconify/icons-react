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
		"content": `<style>.ft5dv1b6b {
  fill: none;
}

.qvrz482gv {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M10 5a2 2 0 1 1 3.999-.001A2 2 0 0 1 10 5m-2 7c0-1.105 1.791-2 4-2s4 .895 4 2Zm-4 8a1 1 0 1 1 2 0a1 1 0 0 1-2 0m7 0a1 1 0 1 1 2 0a1 1 0 0 1-2 0m7 0a1 1 0 1 1 2 0a1 1 0 0 1-2 0");
}

.uekdko26g {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M10 5a2 2 0 1 0 4 0a2 2 0 0 0-4 0m-2 7c0-1.105 1.79-2 4-2s4 .895 4 2Zm-4 8a1 1 0 1 0 2 0a1 1 0 0 0-2 0m7 0a1 1 0 1 0 2 0a1 1 0 0 0-2 0m7 0a1 1 0 1 0 2 0a1 1 0 0 0-2 0M5 19v-1a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v1m-7-7v7");
}
</style><g class="ft5dv1b6b"><path class="qvrz482gv"/><path class="uekdko26g"/></g>`,
		"fallback": "coolicons:network-user-duotone",
	});
}

export default Component;
