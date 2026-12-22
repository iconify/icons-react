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

.t9tclib1u {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M13 7a4 4 0 1 1-8 0a4 4 0 0 1 8 0M3 21a6 6 0 0 1 8.685-5.367l-.448.894l.067.034l.067.036l.066.036l.065.037l.498-.853c-.018.567.069 1.14.281 1.668l.001.002L13.686 21Z");
}

.wnbsou7tb {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M5 7a4 4 0 1 0 8 0a4 4 0 0 0-8 0M3 21a6 6 0 0 1 8.685-5.367M16 16a2 2 0 1 1 2 2m0 3h.01");
}
</style><g class="ft5dv1b6b"><path class="t9tclib1u"/><path class="wnbsou7tb"/></g>`,
		"fallback": "coolicons:user-help-corner-duotone-sharp",
	});
}

export default Component;
