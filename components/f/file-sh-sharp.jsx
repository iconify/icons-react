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
		"content": `<style>.jr84cewkf {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M5 11V3h8m6 6v2m-6-8l6 6m-6-6v6h6m-9 6H8c-2.667 0-2.667 3 0 3s2.667 3 0 3H6m8-6v6m4-6v6m-4-3h4");
}
</style><path class="jr84cewkf"/>`,
		"fallback": "coolicons:file-sh-sharp",
	});
}

export default Component;
