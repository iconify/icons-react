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
		"content": `<style>.f6ph5hduv {
  stroke-opacity: 0.4;
  d: path("M21 15v1a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-2");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.zvu584zoh {
  d: path("M3 14V7c2 2 4 2 6-1l6 5c3.5.5 6 1.5 6 4M11 8l-2 2m5 1l-2 2");
}
</style><g class="nrj6p8qat"><path class="f6ph5hduv"/><path class="zvu584zoh"/></g>`,
		"fallback": "coolicons:shoe-duocolor",
	});
}

export default Component;
