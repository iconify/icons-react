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
		"content": `<style>.e0mivb-zv {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M21 10H3V4h18Zm-9 10H3v-6h9.128v.975A4 4 0 0 0 12 16.019Z");
}

.ft5dv1b6b {
  fill: none;
}

.jd1_woaps {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M3 4h18v6H3zm9 16H3v-6h9.128M7 7zm0 10zm9-1l4 4m0-4l-4 4");
}
</style><g class="ft5dv1b6b"><path class="e0mivb-zv"/><path class="jd1_woaps"/></g>`,
		"fallback": "coolicons:server-close-corner-duotone-sharp",
	});
}

export default Component;
