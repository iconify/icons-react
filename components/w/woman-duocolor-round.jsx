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

.nsgz6wr9a {
  d: path("M14 17v3a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1v-3H8a.58.58 0 0 1-.504-.868l3.216-5.628A1 1 0 0 1 11.58 10h.84a1 1 0 0 1 .868.504l3.216 5.628A.58.58 0 0 1 16 17z");
}

.zlwqkrb4e {
  stroke-opacity: 0.4;
  d: path("M10 5a2 2 0 1 0 4 0a2 2 0 0 0-4 0");
}
</style><g class="nrj6p8qat"><path class="zlwqkrb4e"/><path class="nsgz6wr9a"/></g>`,
		"fallback": "coolicons:woman-duocolor-round",
	});
}

export default Component;
