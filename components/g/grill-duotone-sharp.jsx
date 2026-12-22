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
		"content": `<style>.cj56k-bzj {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M4 9h16a8.06 8.06 0 0 1-8 7.062A8.06 8.06 0 0 1 4 9");
}

.ft5dv1b6b {
  fill: none;
}

.gnq2c9b6h {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M3 9h18M4 9a8.062 8.062 0 0 0 16 0M8 3v2m4-2v2m4-2v2M8 15l-2 6m10-6l2 6");
}
</style><g class="ft5dv1b6b"><path class="cj56k-bzj"/><path class="gnq2c9b6h"/></g>`,
		"fallback": "coolicons:grill-duotone-sharp",
	});
}

export default Component;
