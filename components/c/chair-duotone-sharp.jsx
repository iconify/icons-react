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

.h_6lezd_h {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M5 13h14v4H5Zm2 4v4m10-4v4M7 13L8 3h8l1 10");
}

.sqo6ocxat {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M7 13L8 3h8l1 10h2v4H5v-4Z");
}
</style><g class="ft5dv1b6b"><path class="sqo6ocxat"/><path class="h_6lezd_h"/></g>`,
		"fallback": "coolicons:chair-duotone-sharp",
	});
}

export default Component;
