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
		"content": `<style>.c0lg42bbv {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M6 4h12a3 3 0 0 1 3 3v2a2 2 0 0 1-2 2h-1a4.99 4.99 0 0 0-4.915 4.048c-.031.16-.101.31-.203.437A4 4 0 0 0 12 18v2c-.002.268.023.538.075.8a1 1 0 0 1-.98 1.2H6a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3");
}

.cuyn6tgcc {
  fill: currentColor;
}

.gyo0bhsfg {
  d: path("M9 3v2a1 1 0 0 1-2 0V3a1 1 0 0 1 2 0m8 0v2a1 1 0 0 1-2 0V3a1 1 0 0 1 2 0m3 5a1 1 0 0 1 0 2H4a1 1 0 0 1 0-2Zm-5 8a3 3 0 1 1 6 0v.267A2 2 0 0 1 22 18v2a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2v-2c0-.715.38-1.376 1-1.733Zm4 0a1 1 0 0 0-2 0Z");
}
</style><g class="cuyn6tgcc"><path class="c0lg42bbv"/><path class="gyo0bhsfg"/></g>`,
		"fallback": "coolicons:calendar-lock-corner-bulk",
	});
}

export default Component;
