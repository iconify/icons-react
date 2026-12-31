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
		"content": `<style>.bc0wsqbqk {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M5 7h14v14H5Zm3 0a4 4 0 1 1 8 0m-6 5l4 4m0-4l-4 4");
}

.ft5dv1b6b {
  fill: none;
}

.thcrc-6ij {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M5 7h14v14H5Z");
}
</style><g class="ft5dv1b6b"><path class="thcrc-6ij"/><path class="bc0wsqbqk"/></g>`,
		"fallback": "coolicons:shopping-bag-close-duotone-sharp",
	});
}

export default Component;
