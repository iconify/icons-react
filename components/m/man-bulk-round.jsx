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
		"content": `<style>.cu0a30bpg {
  d: path("M9 5a3 3 0 1 1 6 0a3 3 0 0 1-6 0");
}

.cuyn6tgcc {
  fill: currentColor;
}

.h6l9hwyti {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M9 5a3 3 0 1 1 6 0a3 3 0 0 1-6 0m-2 9v-1.5A3.5 3.5 0 0 1 10.5 9h3a3.5 3.5 0 0 1 3.5 3.5V14a2 2 0 0 1-2 2v4a2 2 0 0 1-2 2h-2a2 2 0 0 1-2-2v-4a2 2 0 0 1-2-2");
}
</style><g class="cuyn6tgcc"><path class="h6l9hwyti"/><path class="cu0a30bpg"/></g>`,
		"fallback": "coolicons:man-bulk-round",
	});
}

export default Component;
