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
		"content": `<style>.dcxtwrbfu {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M3 12h5l2 2h4l2-2h5v8H3Z");
}

.ft5dv1b6b {
  fill: none;
}

.t7tz6cdfu {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("m3 12l3-8h12l3 8v8H3zm0 0h5l2 2h4l2-2h5");
}
</style><g class="ft5dv1b6b"><path class="dcxtwrbfu"/><path class="t7tz6cdfu"/></g>`,
		"fallback": "coolicons:inbox-duotone-sharp",
	});
}

export default Component;
