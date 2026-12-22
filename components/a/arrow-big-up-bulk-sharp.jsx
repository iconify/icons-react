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

.sn54tv1qy {
  d: path("M9 21a1 1 0 0 1-1-1v-7H4a1.002 1.002 0 0 1-.707-1.707l8-8a1 1 0 0 1 1.414 0l8 8A1 1 0 0 1 20 13h-4v7a1 1 0 0 1-1 1Zm5-2v-7a1 1 0 0 1 1-1h2.586L12 5.414L6.414 11H9a1 1 0 0 1 1 1v7Z");
}

.u7i27q7nn {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M15 21H9a1 1 0 0 1-1-1v-7H4a1.002 1.002 0 0 1-.707-1.707l8-8a1 1 0 0 1 1.414 0l8 8A1 1 0 0 1 20 13h-4v7a1 1 0 0 1-1 1");
}
</style><g class="cuyn6tgcc"><path class="u7i27q7nn"/><path class="sn54tv1qy"/></g>`,
		"fallback": "coolicons:arrow-big-up-bulk-sharp",
	});
}

export default Component;
