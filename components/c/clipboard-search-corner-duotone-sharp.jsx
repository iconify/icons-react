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
		"content": `<style>.ejz87zfsn {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M19 11.238a6.832 6.832 0 0 0-7.529 8.784V21H5V5h14Z");
}

.ft5dv1b6b {
  fill: none;
}

.m5x6b0b6p {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M9 5H5v16h6.471M19 11.173V5h-4M9 5V3h6v2M9 5v2h6V5m5 15a2.828 2.828 0 1 1-4-4a2.828 2.828 0 0 1 4 4m0 0l2 2");
}
</style><g class="ft5dv1b6b"><path class="ejz87zfsn"/><path class="m5x6b0b6p"/></g>`,
		"fallback": "coolicons:clipboard-search-corner-duotone-sharp",
	});
}

export default Component;
