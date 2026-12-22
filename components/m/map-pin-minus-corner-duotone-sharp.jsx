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

.mvmcc5bho {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M11.911 19.541A19 19 0 0 1 10 21c-3-2-7-6-7-11a7 7 0 1 1 14 0c0 .945-.143 1.855-.395 2.722M8 9a2 2 0 1 0 3.999.001A2 2 0 0 0 8 9m7 8h6");
}

.wufe_ynmc {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("m15.645 12.443l-.025.084l-.026.084l-.027.084l.467.15V13H15a4.002 4.002 0 0 0-3.094 6.546A19 19 0 0 1 10 21c-3-2-7-6-7-11a6.999 6.999 0 1 1 14 0a9.7 9.7 0 0 1-.395 2.722Z");
}
</style><g class="ft5dv1b6b"><path class="wufe_ynmc"/><path class="mvmcc5bho"/></g>`,
		"fallback": "coolicons:map-pin-minus-corner-duotone-sharp",
	});
}

export default Component;
