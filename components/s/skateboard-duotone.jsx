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
		"content": `<style>.ev-1a573b {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("m3 9l2.496 1.664a2 2 0 0 0 1.11.336h10.788a2 2 0 0 0 1.11-.336L21 9M6 14a2 2 0 1 0 4 0a2 2 0 0 0-4 0m8 0a2 2 0 1 0 4 0a2 2 0 0 0-4 0");
}

.ft5dv1b6b {
  fill: none;
}

.pq-8yz1yb {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M8 16a2 2 0 1 1-.001-3.999A2 2 0 0 1 8 16m8 0a2 2 0 1 1-.001-3.999A2 2 0 0 1 16 16");
}
</style><g class="ft5dv1b6b"><path class="pq-8yz1yb"/><path class="ev-1a573b"/></g>`,
		"fallback": "coolicons:skateboard-duotone",
	});
}

export default Component;
