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

.pz9aw6slc {
  stroke-opacity: 0.4;
  d: path("M8 21v-6a4 4 0 1 1 8 0v6");
}

.s25-wc2iz {
  d: path("M3 21h18M4 21V9a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v12");
}
</style><g class="nrj6p8qat"><path class="pz9aw6slc"/><path class="s25-wc2iz"/></g>`,
		"fallback": "coolicons:building-arch-duocolor-round",
	});
}

export default Component;
