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

.jf83-jvsd {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M13.293 21H4V10l8-7l7.14 6.247M16 16a2 2 0 1 1 2 2m0 3h.01");
}

.s6ee07bkk {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M18.482 10h-.25A5.99 5.99 0 0 0 12 15.936a3.8 3.8 0 0 0 .282 1.551l1.011 2.53V21H4V10l8-7l7.14 6.248Z");
}
</style><g class="ft5dv1b6b"><path class="s6ee07bkk"/><path class="jf83-jvsd"/></g>`,
		"fallback": "coolicons:house-help-corner-duotone-sharp",
	});
}

export default Component;
