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
		"content": `<style>.jr437pb1n {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M5 11V3h8m6 6v2m-6-8l6 6m-6-6v6h6M6 15h4m-2 0v6m10-6h-2c-2.667 0-2.667 3 0 3s2.667 3 0 3h-2");
}
</style><path class="jr437pb1n"/>`,
		"fallback": "coolicons:file-ts-sharp",
	});
}

export default Component;
