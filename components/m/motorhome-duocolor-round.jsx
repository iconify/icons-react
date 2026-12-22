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
		"content": `<style>.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.x-d5t_gmw {
  stroke-opacity: 0.4;
  d: path("M5 18a2 2 0 1 0 4 0a2 2 0 0 0-4 0m10 0a2 2 0 1 0 4 0a2 2 0 0 0-4 0");
}

.xw20gy93a {
  d: path("M5 18a2 2 0 0 1-2-2V8a4 4 0 0 1 4-4h12a2 2 0 1 1 0 4h-1a.618.618 0 0 0-.553.894l1.277 2.553a1 1 0 0 0 .894.553H20a1 1 0 0 1 1 1v3a2 2 0 0 1-2 2M9 18h6M7 9a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1Z");
}
</style><g class="nrj6p8qat"><path class="x-d5t_gmw"/><path class="xw20gy93a"/></g>`,
		"fallback": "coolicons:motorhome-duocolor-round",
	});
}

export default Component;
