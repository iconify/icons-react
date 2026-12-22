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
		"content": `<style>.a09jh_zof {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M12.355 21H6a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v2M8 9V7a4 4 0 0 1 8 0v2m-1 8h6");
}

.ft5dv1b6b {
  fill: none;
}

.p4xzxnyvc {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M20 11v2h-5a3.998 3.998 0 0 0-2.645 7v1H6a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2");
}
</style><g class="ft5dv1b6b"><path class="p4xzxnyvc"/><path class="a09jh_zof"/></g>`,
		"fallback": "coolicons:lock-minus-corner-duotone",
	});
}

export default Component;
