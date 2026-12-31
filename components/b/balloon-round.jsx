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
		"content": `<style>.d-0xu-6bz {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M12 17c-4 0-6-4.5-6-8a6 6 0 1 1 12 0c0 3.5-2 8-6 8m0-11a3 3 0 0 1 3 3m-3 8c0 2-2 2-2 4");
}
</style><path class="d-0xu-6bz"/>`,
		"fallback": "coolicons:balloon-round",
	});
}

export default Component;
