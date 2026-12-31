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

.pou3e-bpx {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M7 9a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2Z");
}

.q9b77tb7t {
  d: path("M2 9V4a2 2 0 0 1 1.999-2H9a2 2 0 0 1 2 2a1 1 0 0 1-2 0H4v5a1 1 0 0 1 0 2a1.98 1.98 0 0 1-1.414-.586A1.98 1.98 0 0 1 2 9m5 0a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2Zm2 0v6h6V9Zm11 6a1 1 0 0 1 0-2a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-5a2 2 0 0 1-2-2a1 1 0 0 1 2 0h5Z");
}
</style><g class="cuyn6tgcc"><path class="pou3e-bpx"/><path class="q9b77tb7t"/></g>`,
		"fallback": "coolicons:bring-to-front-bulk",
	});
}

export default Component;
