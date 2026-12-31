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
		"content": `<style>.afx-xwb1q {
  stroke-opacity: 0.4;
  d: path("M7 8V4h10v4M7 8h10");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.y0p378s_e {
  d: path("m17 8l4 12H3L7 8m3 0L9 20m5-12l1 12");
}
</style><g class="nrj6p8qat"><path class="afx-xwb1q"/><path class="y0p378s_e"/></g>`,
		"fallback": "coolicons:skirt-duocolor-sharp",
	});
}

export default Component;
