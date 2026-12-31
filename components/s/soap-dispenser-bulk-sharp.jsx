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

.disjp07da {
  d: path("M12 2h3a1 1 0 0 1 1 1v2a1 1 0 0 1-2 0V4h-1v3a1 1 0 0 1-1 1h2a1 1 0 0 1 0 2h-4a1 1 0 0 1 0-2h2a1 1 0 0 1-1-1V4H9a1 1 0 0 1 0-2Z");
}

.kx91rxrln {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M9 8V7a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v1h2a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1Z");
}
</style><g class="cuyn6tgcc"><path class="kx91rxrln"/><path class="disjp07da"/></g>`,
		"fallback": "coolicons:soap-dispenser-bulk-sharp",
	});
}

export default Component;
