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
		"content": `<style>.ft5dv1b6b {
  fill: none;
}

.k_r3lbccy {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("m14 7l3 9l-5 5l-5-5l3-9l-2-4h8Z");
}

.lp8xcdbzi {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("m14 7l3 9l-5 5l-5-5l3-9m0 0L8 3h8l-2 4Z");
}
</style><g class="ft5dv1b6b"><path class="k_r3lbccy"/><path class="lp8xcdbzi"/></g>`,
		"fallback": "coolicons:tie-duotone-sharp",
	});
}

export default Component;
