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
		"content": `<style>.dxrz8tbnn {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M12 4h7a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zm-1 16H5a2 2 0 0 1-2-2v-2a2 2 0 0 1 2-2h7M7 7zm0 10zm8 1a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1h-4a1 1 0 0 1-1-1Zm1-1v-1a2 2 0 1 1 4 0v1");
}

.ft5dv1b6b {
  fill: none;
}

.hscvqv7ou {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M21 6v2a2 2 0 0 1-2 2h-.686a6 6 0 0 0-.638 0H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2m-9 8.989c0 .014-.017.023-.024.033A5 5 0 0 0 11 18v2H5a2 2 0 0 1-2-2v-2a2 2 0 0 1 2-2h7Z");
}
</style><g class="ft5dv1b6b"><path class="hscvqv7ou"/><path class="dxrz8tbnn"/></g>`,
		"fallback": "coolicons:server-lock-corner-duotone",
	});
}

export default Component;
