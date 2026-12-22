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
		"content": `<style>.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.pudvhhbke {
  d: path("M4 3c1 1 2 3 2 5c0 3-3 5-3 8c0 2 1 4 2 5M19 3c1 1 2 3 2 5c0 3-3 5-3 8c0 2 1 4 2 5");
}

.y4dky3bfl {
  stroke-opacity: 0.4;
  d: path("M10 8q1.5 2 3 0t3 0m-8 8q1.5 2 3 0t3 0");
}
</style><g class="nrj6p8qat"><path class="y4dky3bfl"/><path class="pudvhhbke"/></g>`,
		"fallback": "coolicons:river-duocolor-round",
	});
}

export default Component;
