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

.uus91hnkt {
  d: path("m14 10l7-7M9.128 11.128a5 5 0 1 0 3.745 3.745");
}

.zas2ej4ko {
  stroke-opacity: 0.4;
  d: path("m16 8l2 2m1-5l2 2M2 4l18 18");
}
</style><g class="nrj6p8qat"><path class="zas2ej4ko"/><path class="uus91hnkt"/></g>`,
		"fallback": "coolicons:key-off-duocolor-sharp",
	});
}

export default Component;
