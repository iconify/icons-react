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

.gr2xh19kf {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M19.762 10.259A5.996 5.996 0 0 0 12 15.936c-.015.53.081 1.058.281 1.549l.001.002l.955 2.389l.15.96A8.94 8.94 0 0 1 8 20l-5 1l1-5a8.946 8.946 0 0 1 9.968-12.725a8.95 8.95 0 0 1 6.759 6.767Z");
}

.ye_1os2ok {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M13.387 20.836A8.94 8.94 0 0 1 8 20l-5 1l1-5a8.944 8.944 0 1 1 16.727-5.958M16 16a2 2 0 1 1 2 2m0 3h.01");
}
</style><g class="ft5dv1b6b"><path class="gr2xh19kf"/><path class="ye_1os2ok"/></g>`,
		"fallback": "coolicons:chat-circle-help-corner-duotone-round",
	});
}

export default Component;
