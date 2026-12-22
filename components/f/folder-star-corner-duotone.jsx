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
		"content": `<style>.a_3621bxk {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M10.49 20H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h5l2 2h7a2 2 0 0 1 2 2v3.837M18 15.3l.9 1.8l2.1.3l-1.5 1.5l.3 1.8l-1.8-.9l-1.8.9l.3-1.8l-1.5-1.5l2.1-.3Z");
}

.a8w1p2rim {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M12 6h7a2 2 0 0 1 2 2v3.837h-.988a4.003 4.003 0 0 0-5.351 1.249a1 1 0 0 1-.598.419a4 4 0 0 0-2.394 1.67a4 4 0 0 0-.626 2.849c.047.297-.043.599-.243.823c-.199.222-.31.51-.31.808V20H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h5Zm6.9 11.1l2.1.3l-1.5 1.5l.3 1.8l-1.8-.9l-1.8.9l.3-1.8l-1.5-1.5l2.1-.3l.9-1.8Z");
}

.ft5dv1b6b {
  fill: none;
}
</style><g class="ft5dv1b6b"><path class="a8w1p2rim"/><path class="a_3621bxk"/></g>`,
		"fallback": "coolicons:folder-star-corner-duotone",
	});
}

export default Component;
