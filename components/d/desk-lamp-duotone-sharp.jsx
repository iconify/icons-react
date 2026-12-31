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

.gxz2u2b3g {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("m13 4l7 3l-7 7l-3-7Z");
}

.kf3b8wb8x {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("m10 7l3-3l7 3l-7 7zM8 21l-3-8l5-6M4 21h9");
}
</style><g class="ft5dv1b6b"><path class="gxz2u2b3g"/><path class="kf3b8wb8x"/></g>`,
		"fallback": "coolicons:desk-lamp-duotone-sharp",
	});
}

export default Component;
