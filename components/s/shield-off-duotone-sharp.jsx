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
		"content": `<style>.f94lmiboy {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M10.82 3.82Q11.41 3.442 12 3q4 3 8 3v4c0 .958-.106 1.855-.305 2.695m-1.952 4.048C16.3 18.59 14.279 19.987 12 21c-4.5-2-8-5.5-8-11V6q1.334 0 2.667-.333M3 2l19 19");
}

.ft5dv1b6b {
  fill: none;
}

.rkft94bds {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M19.695 12.695L10.82 3.82Q11.425 3.432 12 3c2.326 1.742 5.048 2.998 8 3v4a11.6 11.6 0 0 1-.305 2.695M12 21c-4.676-2.082-7.994-5.653-8-11V6a11 11 0 0 0 2.667-.333l11.076 11.076C16.254 18.648 14.192 20.025 12 21");
}
</style><g class="ft5dv1b6b"><path class="rkft94bds"/><path class="f94lmiboy"/></g>`,
		"fallback": "coolicons:shield-off-duotone-sharp",
	});
}

export default Component;
