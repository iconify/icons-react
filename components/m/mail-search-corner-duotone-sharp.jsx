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
		"content": `<style>.cw_v499mq {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M3 19V5h18v6.471h-.977A6.833 6.833 0 0 0 11.238 19Z");
}

.ft5dv1b6b {
  fill: none;
}

.l2b6k5bur {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M11.173 19H3V5h18v6.471M3 5l6 6h6l6-6m-1 15a2.828 2.828 0 1 1-4-4a2.828 2.828 0 0 1 4 4m0 0l2 2");
}
</style><g class="ft5dv1b6b"><path class="cw_v499mq"/><path class="l2b6k5bur"/></g>`,
		"fallback": "coolicons:mail-search-corner-duotone-sharp",
	});
}

export default Component;
