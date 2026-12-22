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

.hvb8dj6qf {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M5 2h14a3 3 0 0 1 3 3v7.336a1.002 1.002 0 0 1-1.707.707l-.168-.168A3 3 0 0 0 18 12h-.018c-.79 0-1.548.314-2.106.874l-3.001 3.001a3.006 3.006 0 0 0 0 4.25l.168.168A1 1 0 0 1 12.336 22H5a3 3 0 0 1-3-3V5a3 3 0 0 1 3-3");
}

.jxp18-t_u {
  d: path("M11 8a2 2 0 1 1 3.999-.001A2 2 0 0 1 11 8m-8.707 7.293l4-4a2.415 2.415 0 0 1 3.414 0l3 3q.023.022.047.041a.999.999 0 1 1-1.204 1.596a2.4 2.4 0 0 1-.257-.223l-3-3a.415.415 0 0 0-.586 0l-4 4a.999.999 0 1 1-1.414-1.414m15 6.414l-3-3a1 1 0 0 1 1.414-1.414L17 18.586V15a1 1 0 0 1 2 0v3.586l1.293-1.293a.999.999 0 1 1 1.414 1.414l-3 3a1 1 0 0 1-1.414 0");
}
</style><g class="cuyn6tgcc"><path class="hvb8dj6qf"/><path class="jxp18-t_u"/></g>`,
		"fallback": "coolicons:image-download-corner-bulk",
	});
}

export default Component;
