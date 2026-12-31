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
		"content": `<style>.oq7srhabw {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M16 6c0-1.657-1.79-3-4-3S8 4.343 8 6c0 4 8 2 8 6m-8 6c0 1.657 1.79 3 4 3s4-1.343 4-3c0-4-8-2-8-6m0 0c0-1.657 1.79-3 4-3m4 3c0 1.657-1.79 3-4 3");
}
</style><path class="oq7srhabw"/>`,
		"fallback": "coolicons:section-sign-duotone-round",
	});
}

export default Component;
