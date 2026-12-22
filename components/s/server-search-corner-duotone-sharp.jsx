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
		"content": `<style>.flkdciugz {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M3 4h18v6H3zm8.245 16H3v-6h8.865M7 7zm0 10zm13 3a2.828 2.828 0 1 1-4-4a2.828 2.828 0 0 1 4 4m0 0l2 2");
}

.ft5dv1b6b {
  fill: none;
}

.xw9zmvb_i {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M21 10H3V4h18Zm-9.135 4.985a6.84 6.84 0 0 0-.62 4.058V20H3v-6h8.865Z");
}
</style><g class="ft5dv1b6b"><path class="xw9zmvb_i"/><path class="flkdciugz"/></g>`,
		"fallback": "coolicons:server-search-corner-duotone-sharp",
	});
}

export default Component;
