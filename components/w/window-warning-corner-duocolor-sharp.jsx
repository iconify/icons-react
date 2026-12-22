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

.phl1oub2d {
  stroke-opacity: 0.4;
  d: path("M18 15v3m0 3h.01");
}

.qes50mbhm {
  d: path("M14 20H3V4h18v7.535M3 8h18");
}
</style><g class="nrj6p8qat"><path class="phl1oub2d"/><path class="qes50mbhm"/></g>`,
		"fallback": "coolicons:window-warning-corner-duocolor-sharp",
	});
}

export default Component;
