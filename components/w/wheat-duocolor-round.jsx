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
		"content": `<style>.b-cli_blm {
  d: path("M12 3c-2 1-3 3-2 5c-1-1-2-1-4-1c0 2 0 4 2 5H6q0 6 6 6t6-6h-2c2-1 2-3 2-5c-2 0-3 0-4 1c1-2 0-4-2-5m-2 5l2 2l2-2m-6 4l4 2l4-2");
}

.bw-haobgr {
  stroke-opacity: 0.4;
  d: path("M12 10v4m0 0v4m0 0v3");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="nrj6p8qat"><path class="bw-haobgr"/><path class="b-cli_blm"/></g>`,
		"fallback": "coolicons:wheat-duocolor-round",
	});
}

export default Component;
