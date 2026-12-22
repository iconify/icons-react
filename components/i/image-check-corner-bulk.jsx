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

.q541b8bew {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M5 2h14a3 3 0 0 1 3 3v7a1 1 0 0 1-1 1q-.222-.002-.441.028l-.007.001a3 3 0 0 0-1.677.846l-1.293 1.293a1 1 0 0 1-1.175.177a3.006 3.006 0 0 0-3.532 4.78l.168.168A1 1 0 0 1 12.336 22H5a3 3 0 0 1-3-3V5a3 3 0 0 1 3-3");
}

.xmd5cdnyz {
  d: path("M11 8a2 2 0 1 1 3.999-.001A2 2 0 0 1 11 8m-8.707 7.293l4-4a2.415 2.415 0 0 1 3.414 0l3 3q.023.022.047.041a.999.999 0 1 1-1.204 1.596a2.4 2.4 0 0 1-.257-.223l-3-3a.415.415 0 0 0-.586 0l-4 4a.999.999 0 1 1-1.414-1.414m13.414 2L17 18.586l3.293-3.293a.999.999 0 1 1 1.414 1.414l-4 4a1 1 0 0 1-1.414 0l-2-2a1 1 0 0 1 1.414-1.414");
}
</style><g class="cuyn6tgcc"><path class="q541b8bew"/><path class="xmd5cdnyz"/></g>`,
		"fallback": "coolicons:image-check-corner-bulk",
	});
}

export default Component;
