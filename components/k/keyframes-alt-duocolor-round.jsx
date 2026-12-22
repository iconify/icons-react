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

.x7qefcbxi {
  stroke-opacity: 0.4;
  d: path("m12 8l3 3a1.414 1.414 0 0 1 0 2l-3 3m6-8l3 3a1.414 1.414 0 0 1 0 2l-3 3");
}

.yldwad7uv {
  d: path("m8 10l1 1a1.414 1.414 0 0 1 0 2l-2 2a1.414 1.414 0 0 1-2 0l-2-2a1.414 1.414 0 0 1 0-2l2-2a1.414 1.414 0 0 1 2 0z");
}
</style><g class="nrj6p8qat"><path class="x7qefcbxi"/><path class="yldwad7uv"/></g>`,
		"fallback": "coolicons:keyframes-alt-duocolor-round",
	});
}

export default Component;
