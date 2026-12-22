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
		"content": `<style>.z6y1tbiid {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("m19 12l-1.652 7.434A2 2 0 0 1 15.396 21H5a1.604 1.604 0 0 1-1.566-1.952L6.652 4.566A2 2 0 0 1 8.604 3H19c1.026 0 1.789.95 1.566 1.952z");
}
</style><path class="z6y1tbiid"/>`,
		"fallback": "coolicons:parallelogram-duocolor-round",
	});
}

export default Component;
