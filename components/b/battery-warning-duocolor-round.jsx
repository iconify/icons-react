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
		"content": `<style>.jyeouccqg {
  stroke-opacity: 0.4;
  d: path("M11 7v6m0 4h.01");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.r1hc1sbyc {
  d: path("M7 7H6a3 3 0 0 0-3 3v4a3 3 0 0 0 3 3h1m8-10a3 3 0 0 1 3 3v4a3 3 0 0 1-3 3m6-7v4");
}
</style><g class="nrj6p8qat"><path class="jyeouccqg"/><path class="r1hc1sbyc"/></g>`,
		"fallback": "coolicons:battery-warning-duocolor-round",
	});
}

export default Component;
