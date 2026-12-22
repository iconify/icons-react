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

.rod0f5bvj {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M10 19H7a4 4 0 0 1-4-4V9a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v.02M3 9h18M7 15h3.25M14 18a4 4 0 1 0 8 0a4 4 0 0 0-8 0m4-1v1h1");
}

.vutkszq5o {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M21 9v.02l-1 .005l-3.768 1.166A8.006 8.006 0 0 0 10.056 19H7a4 4 0 0 1-4-4V9a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4");
}
</style><g class="ft5dv1b6b"><path class="vutkszq5o"/><path class="rod0f5bvj"/></g>`,
		"fallback": "coolicons:credit-card-clock-corner-duotone-round",
	});
}

export default Component;
