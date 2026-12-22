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
		"content": `<style>.h7-t2qbtf {
  stroke-opacity: 0.4;
  d: path("M15 18h6m-3-3v6");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.w4u8s7b7x {
  d: path("M12 4h6a3 3 0 1 1 0 6H6a3 3 0 1 1 0-6zm-.873 16H6a3 3 0 1 1 0-6h6.144M7 7zm0 10z");
}
</style><g class="nrj6p8qat"><path class="h7-t2qbtf"/><path class="w4u8s7b7x"/></g>`,
		"fallback": "coolicons:server-plus-corner-duocolor-round",
	});
}

export default Component;
