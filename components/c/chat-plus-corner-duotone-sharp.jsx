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
		"content": `<style>.d-tsa8xry {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M11 17H7l-4 4V3h18v8.535M15 18h6m-3-3v6");
}

.ft5dv1b6b {
  fill: none;
}

.xz5iznbny {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M3 3h18v8.535h-.988a4.01 4.01 0 0 0-5.778 2.1a1 1 0 0 1-.599.599A4.01 4.01 0 0 0 11.122 17H7l-4 4Z");
}
</style><g class="ft5dv1b6b"><path class="xz5iznbny"/><path class="d-tsa8xry"/></g>`,
		"fallback": "coolicons:chat-plus-corner-duotone-sharp",
	});
}

export default Component;
