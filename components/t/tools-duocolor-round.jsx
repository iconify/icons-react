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
		"content": `<style>.n3g_c5bzh {
  d: path("M10 9a4.743 4.743 0 0 1 6-6l-2 2l3 3l2-2a4.743 4.743 0 0 1-6 6l-6 6a2.121 2.121 0 1 1-3-3Z");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.v4jf678xn {
  stroke-opacity: 0.4;
  d: path("m3 3l3 3m12 9l2 2a2.121 2.121 0 1 1-3 3l-2-2Z");
}
</style><g class="nrj6p8qat"><path class="v4jf678xn"/><path class="n3g_c5bzh"/></g>`,
		"fallback": "coolicons:tools-duocolor-round",
	});
}

export default Component;
