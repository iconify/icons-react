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

.oyy4p_b7n {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M12 20H4V4h16v8m-4 4l4 4m0-4l-4 4");
}

.z4pkoxbws {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M20 12h-3.985A4 4 0 0 0 12 16.019V20H4V4h16Z");
}
</style><g class="ft5dv1b6b"><path class="z4pkoxbws"/><path class="oyy4p_b7n"/></g>`,
		"fallback": "coolicons:note-close-corner-duotone-sharp",
	});
}

export default Component;
