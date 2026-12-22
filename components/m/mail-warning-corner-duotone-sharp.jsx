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

.hzrjngmwb {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M14 19H3V5h18v6.535M3 5l6 6h6l6-6m-3 10v3m0 3h.01");
}

.mprzsbpwq {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M3 5h18v6.535h-1A3.96 3.96 0 0 0 18.208 11h-.414A3.986 3.986 0 0 0 14 15v4H3Z");
}
</style><g class="ft5dv1b6b"><path class="mprzsbpwq"/><path class="hzrjngmwb"/></g>`,
		"fallback": "coolicons:mail-warning-corner-duotone-sharp",
	});
}

export default Component;
