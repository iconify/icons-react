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

.rjvmbxbew {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M20 11v8c.001.203-.047.402-.14.582c-.371.712-1.242.835-1.932.549a2 2 0 0 1-.635-.424l-5-5a.414.414 0 0 0-.586 0l-5 5a2 2 0 0 1-.635.424c-.69.286-1.561.163-1.932-.549A1.25 1.25 0 0 1 4 19v-8c0-.265.105-.52.293-.707l6-6a2.414 2.414 0 0 1 3.414 0l6 6A1 1 0 0 1 20 11");
}

.xqf5-gbuk {
  d: path("M20 19c.001.203-.047.402-.14.582c-.371.712-1.242.835-1.932.549a2 2 0 0 1-.635-.424l-5-5a.414.414 0 0 0-.586 0l-5 5a2 2 0 0 1-.635.424c-.69.286-1.561.163-1.932-.549A1.25 1.25 0 0 1 4 19v-8c0-.265.105-.52.293-.707l6-6a2.414 2.414 0 0 1 3.414 0l6 6A1 1 0 0 1 20 11Zm-2-7.586l-5.707-5.707a.414.414 0 0 0-.586 0L6 11.414v6.172l4.293-4.293a2.414 2.414 0 0 1 3.414 0L18 17.586Z");
}
</style><g class="cuyn6tgcc"><path class="rjvmbxbew"/><path class="xqf5-gbuk"/></g>`,
		"fallback": "coolicons:arrow-badge-up-bulk",
	});
}

export default Component;
