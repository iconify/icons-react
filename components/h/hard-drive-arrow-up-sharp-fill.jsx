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
		"content": `<style>.a_erq3bax {
  fill: currentColor;
  fill-rule: evenodd;
  d: path("M1.0809 12.6061L4.0809 5.6061C4.2384 5.2384 4.6 5 5 5L13 5L13 7L5.6594 7L3.5165 12L22 12C22.5523 12 23 12.4477 23 13L23 22C23 22.5523 22.5523 23 22 23L2 23C1.4477 23 1 22.5523 1 22L1 13C1 12.8646 1.0275 12.7306 1.0809 12.6061ZM19 17.5C19 16.6716 18.3284 16 17.5 16C16.6716 16 16 16.6716 16 17.5C16 18.3284 16.6716 19 17.5 19C18.3284 19 19 18.3284 19 17.5Z");
  stroke: none;
}

.d3086cwht {
  d: path("M19 9L19 2M15.7071 5.2929L19 2L22.2929 5.2929");
}

.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="gp_8x1bzb"><path clip-rule="evenodd" class="a_erq3bax"/><path class="d3086cwht"/></g>`,
		"fallback": "keyline-icons:hard-drive-arrow-up-sharp-fill",
	});
}

export default Component;
