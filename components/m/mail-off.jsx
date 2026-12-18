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
		"content": `<style>.vcjvy-bny {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M9.6569 4L19 4C20.6569 4 22 5.3431 22 7L22 16.3431M19.8715 19.8715C19.5957 19.9551 19.3031 20 19 20L5 20C3.3432 20 2 18.6569 2 17L2 7C2 5.6462 2.8967 4.5019 4.1285 4.1285M2 7L10.7786 10.7786M15.4683 9.8115L22 7M2 2L22 22");
}
</style><path class="vcjvy-bny"/>`,
		"fallback": "keyline-icons:mail-off",
	});
}

export default Component;
