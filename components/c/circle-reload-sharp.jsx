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
		"content": `<style>.h437ecc2f {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M3 12a9 9 0 1 0 18 0a9 9 0 0 0-18 0m12-2a3.605 3.605 0 0 0-6 0m2 0H9V8m0 6a3.605 3.605 0 0 0 6 0m-2 0h2v2");
}
</style><path class="h437ecc2f"/>`,
		"fallback": "coolicons:circle-reload-sharp",
	});
}

export default Component;
