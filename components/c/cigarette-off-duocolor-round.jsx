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
		"content": `<style>.dk3676aly {
  d: path("M20 19H4a1 1 0 0 1-1-1v-2a1 1 0 0 1 1-1h12m-8 0v4M19 5c1.5.75 1.5 2.25 0 3s-1.5 2.25 0 3");
}

.lmxlbqbeq {
  stroke-opacity: 0.4;
  d: path("m3 2l19 19");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="nrj6p8qat"><path class="lmxlbqbeq"/><path class="dk3676aly"/></g>`,
		"fallback": "coolicons:cigarette-off-duocolor-round",
	});
}

export default Component;
