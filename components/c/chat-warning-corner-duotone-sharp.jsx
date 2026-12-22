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

.fuloj8ymv {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M14 17H7l-4 4V3h18v8.535M18 15v3m0 3h.01");
}

.weobefb_o {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M14 17H7l-4 4V3h18v8.535h-1A4 4 0 0 0 14 15Z");
}
</style><g class="ft5dv1b6b"><path class="weobefb_o"/><path class="fuloj8ymv"/></g>`,
		"fallback": "coolicons:chat-warning-corner-duotone-sharp",
	});
}

export default Component;
