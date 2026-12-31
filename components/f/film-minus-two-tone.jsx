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
		"content": `<style>.jghebp-lv {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M21 12L21 18C21 20.2091 19.2091 22 17 22L5 22C2.7909 22 1 20.2091 1 18L1 6C1 3.7909 2.7909 2 5 2L9 2.0001C9.5497 2.0001 9.9958 2.4435 10 2.9922L10 9.0001C10 10.099 10.8863 10.9909 11.9831 11L20 11C20.5523 11 21 11.4477 21 12Z");
  stroke: none;
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.ogqgsdb-w {
  d: path("M20 12L20 18C20 19.6569 18.6569 21 17 21L5 21C3.3431 21 2 19.6569 2 18L2 6C2 4.3431 3.3431 3 5 3L9 3M7 3L7 21M15 12L15 21M2 12L20 12M2 7.5L7 7.5M2 16.5L7 16.5M15 16.5L20 16.5M16 4L22 4");
}
</style><g class="nrj6p8qat"><path class="jghebp-lv"/><path class="ogqgsdb-w"/></g>`,
		"fallback": "keyline-icons:film-minus-two-tone",
	});
}

export default Component;
