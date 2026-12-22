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
		"content": `<style>.b0ukn4b9y {
  d: path("M11 8a2 2 0 1 1 3.999-.001A2 2 0 0 1 11 8m-8.707 7.293l3-3a3.83 3.83 0 0 1 5.414 0l2 2q.023.022.047.041a.999.999 0 1 1-1.204 1.596a2.4 2.4 0 0 1-.257-.223l-2-2a1.83 1.83 0 0 0-2.586 0l-3 3a.999.999 0 1 1-1.414-1.414m13.414 2L17 18.586l3.293-3.293a.999.999 0 1 1 1.414 1.414l-4 4a1 1 0 0 1-1.414 0l-2-2a1 1 0 0 1 1.414-1.414");
}

.cuyn6tgcc {
  fill: currentColor;
}

.cz7hywg2p {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M7 2h10a5 5 0 0 1 5 5v5a1 1 0 0 1-1 1q-.222-.002-.441.028l-.007.001a3 3 0 0 0-1.677.846l-1.293 1.293a1 1 0 0 1-1.175.177a3.006 3.006 0 0 0-3.532 4.78l.168.168A1 1 0 0 1 12.336 22H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5");
}
</style><g class="cuyn6tgcc"><path class="cz7hywg2p"/><path class="b0ukn4b9y"/></g>`,
		"fallback": "coolicons:image-check-corner-bulk-round",
	});
}

export default Component;
