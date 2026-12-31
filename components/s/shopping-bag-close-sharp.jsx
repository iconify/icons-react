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
		"content": `<style>.nez9olbml {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M5 7h14v14H5Zm3 0a4 4 0 1 1 8 0m-6 5l4 4m0-4l-4 4");
}
</style><path class="nez9olbml"/>`,
		"fallback": "coolicons:shopping-bag-close-sharp",
	});
}

export default Component;
