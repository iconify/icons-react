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

.ximnqebts {
  stroke-opacity: 0.4;
  d: path("M15 18h6");
}

.y0-vvqhva {
  d: path("m8 6l4-2l6 3a1.118 1.118 0 0 1 0 2l-6 3l-6-3a1.118 1.118 0 0 1 0-2zm-4 6l8 4m-8 0l8 4");
}
</style><g class="nrj6p8qat"><path class="ximnqebts"/><path class="y0-vvqhva"/></g>`,
		"fallback": "coolicons:layers-minus-duocolor-round",
	});
}

export default Component;
