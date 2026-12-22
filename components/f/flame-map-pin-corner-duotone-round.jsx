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
		"content": `<style>.bu4hgsb7w {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M9 3c.5 2.5 2 4.5 4 6q.371.372.664.784m-2.478 10.805A6 6 0 0 1 3 15c0-1.5.5-2.5 1-3m0 0a2 2 0 1 0 4 0c0-1.5-.5-2-1-3c-1-2-.5-4 2-6m8 18c-1.5-1-3-3-3-5a3 3 0 0 1 6 0c0 2-1.5 4-3 5m0-5h.01");
}

.ft5dv1b6b {
  fill: none;
}

.g_u4ktbjc {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M13 9q.382.381.691.824a7.02 7.02 0 0 0-3.123 3.4c-1.028 2.407-.576 5.116.706 7.33A6 6 0 0 1 3 15c0-1.042.239-2.236 1-3a2 2 0 1 0 4 0c0-1.5-.5-2-1-3c-1.223-2.459.071-4.454 2-6c.496 2.465 2.015 4.508 4 6m4 12c-1.579-1.055-2.998-3.044-3-5a3 3 0 1 1 6 0c-.002 1.956-1.421 3.945-3 5");
}
</style><g class="ft5dv1b6b"><path class="g_u4ktbjc"/><path class="bu4hgsb7w"/></g>`,
		"fallback": "coolicons:flame-map-pin-corner-duotone-round",
	});
}

export default Component;
