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
		"content": `<style>.ejhy06boc {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M5 4h14a2 2 0 1 1 0 4h-1a.62.62 0 0 0-.553.894l1.277 2.553a1 1 0 0 0 .894.553H20a1 1 0 0 1 1 1v3a2 2 0 0 1-2 2a1.999 1.999 0 0 0-3-1.732c-.619.357-1 1.017-1 1.732H9a1.999 1.999 0 0 0-3-1.732c-.619.357-1 1.017-1 1.732a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2");
}

.ft5dv1b6b {
  fill: none;
}

.ycgfngbwg {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M5 18a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h14a2 2 0 1 1 0 4h-1a.618.618 0 0 0-.553.894l1.277 2.553a1 1 0 0 0 .894.553H20a1 1 0 0 1 1 1v3a2 2 0 0 1-2 2M9 18h6M7 9a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1Zm-2 9a2 2 0 1 0 4 0a2 2 0 0 0-4 0m10 0a2 2 0 1 0 4 0a2 2 0 0 0-4 0");
}
</style><g class="ft5dv1b6b"><path class="ejhy06boc"/><path class="ycgfngbwg"/></g>`,
		"fallback": "coolicons:motorhome-duotone",
	});
}

export default Component;
