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
		"content": `<style>.bw4bjwbis {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M3 2h18a1 1 0 0 1 0 2H3a1 1 0 0 1 0-2");
}

.cuyn6tgcc {
  fill: currentColor;
}

.j2as_obpt {
  d: path("M3.01 6a1 1 0 0 1 0 2H3a1 1 0 0 1 0-2Zm9 0a1 1 0 0 1 0 2H12a1 1 0 0 1 0-2Zm8.98 2a1 1 0 0 1 0-2H21a1 1 0 0 1 0 2ZM3.01 11a1 1 0 0 1 0 2H3a1 1 0 0 1 0-2Zm4 0a1 1 0 0 1 0 2H7a1 1 0 0 1 0-2Zm5 0a1 1 0 0 1 0 2H12a1 1 0 0 1 0-2Zm5 0a1 1 0 0 1 0 2H17a1 1 0 0 1 0-2Zm3.98 2a1 1 0 0 1 0-2H21a1 1 0 0 1 0 2ZM3.01 16a1 1 0 0 1 0 2H3a1 1 0 0 1 0-2Zm9 0a1 1 0 0 1 0 2H12a1 1 0 0 1 0-2Zm8.98 2a1 1 0 0 1 0-2H21a1 1 0 0 1 0 2ZM3.01 20a1 1 0 0 1 0 2H3a1 1 0 0 1 0-2Zm4 0a1 1 0 0 1 0 2H7a1 1 0 0 1 0-2Zm5 0a1 1 0 0 1 0 2H12a1 1 0 0 1 0-2Zm5 0a1 1 0 0 1 0 2H17a1 1 0 0 1 0-2Zm3.98 2a1 1 0 0 1 0-2H21a1 1 0 0 1 0 2Z");
}
</style><g class="cuyn6tgcc"><path class="bw4bjwbis"/><path class="j2as_obpt"/></g>`,
		"fallback": "coolicons:border-top-bulk-round",
	});
}

export default Component;
