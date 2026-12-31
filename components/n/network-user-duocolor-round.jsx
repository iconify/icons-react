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

.s-2d8db6w {
  stroke-opacity: 0.4;
  d: path("M5 19a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3m-7-7v7");
}

.tgnogzbwy {
  d: path("M10 5a2 2 0 1 0 4 0a2 2 0 0 0-4 0m-2 7c0-1.105 1.79-2 4-2s4 .895 4 2Zm-4 8a1 1 0 1 0 2 0a1 1 0 0 0-2 0m7 0a1 1 0 1 0 2 0a1 1 0 0 0-2 0m7 0a1 1 0 1 0 2 0a1 1 0 0 0-2 0");
}
</style><g class="nrj6p8qat"><path class="s-2d8db6w"/><path class="tgnogzbwy"/></g>`,
		"fallback": "coolicons:network-user-duocolor-round",
	});
}

export default Component;
