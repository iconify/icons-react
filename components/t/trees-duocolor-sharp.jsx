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

.unczjzl8x {
  stroke-opacity: 0.4;
  d: path("m14 6l2-3l5 7h-3l3 7h-4m0 0v4");
}

.w9l2i4-vg {
  d: path("m8 5l4 6h-2l3 6H3l3-6H4zm0 12v4");
}
</style><g class="nrj6p8qat"><path class="unczjzl8x"/><path class="w9l2i4-vg"/></g>`,
		"fallback": "coolicons:trees-duocolor-sharp",
	});
}

export default Component;
