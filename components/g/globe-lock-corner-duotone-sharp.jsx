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

.iwkxurkbo {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M20.592 9.313A9 9 0 0 0 12 3a9 9 0 0 0-9 9a9 9 0 0 0 5.626 8.346M12 3c-2.21 0-4 4.03-4 9c0 1.015.075 2 .212 2.9M12 3c1.762 0 3.256 2.561 3.79 6.117M3 12h7.356M13 16h8v5h-8Zm2 0v-1a2 2 0 1 1 4 0v1");
}

.vcgjgrbcr {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M11.676 12.22A4 4 0 0 0 9 16v4.486A9 9 0 0 1 11.944 3a9 9 0 0 1 8.914 7.397a6.01 6.01 0 0 0-9.182 1.823");
}
</style><g class="ft5dv1b6b"><path class="vcgjgrbcr"/><path class="iwkxurkbo"/></g>`,
		"fallback": "coolicons:globe-lock-corner-duotone-sharp",
	});
}

export default Component;
