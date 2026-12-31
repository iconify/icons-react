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
		"content": `<style>.fj4xr-n_w {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("m18 7l2 14h-6l-2-9l-2 9H4L6 7m0 0V3h12v4M6 7h12");
}

.ft5dv1b6b {
  fill: none;
}

.osjxn9b1k {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M6 3h12v4l2 14h-6l-2-9l-2 9H4L6 7Z");
}
</style><g class="ft5dv1b6b"><path class="osjxn9b1k"/><path class="fj4xr-n_w"/></g>`,
		"fallback": "coolicons:pants-duotone-sharp",
	});
}

export default Component;
