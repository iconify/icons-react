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
		"content": `<style>.cuyn6tgcc {
  fill: currentColor;
}

.txm7iccfk {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M17 6h4a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1h9V7a1 1 0 0 1 1-1");
}

.w3mne80_s {
  d: path("M2 17V3a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1");
}
</style><g class="cuyn6tgcc"><path class="txm7iccfk"/><path class="w3mne80_s"/></g>`,
		"fallback": "coolicons:drop-shadow-bulk-sharp",
	});
}

export default Component;
