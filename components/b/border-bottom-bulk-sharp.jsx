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
		"content": `<style>.cq7dfnbet {
  d: path("M3.01 2a1 1 0 0 1 0 2H3a1 1 0 0 1 0-2Zm4 0a1 1 0 0 1 0 2H7a1 1 0 0 1 0-2Zm5 0a1 1 0 0 1 0 2H12a1 1 0 0 1 0-2Zm5 0a1 1 0 0 1 0 2H17a1 1 0 0 1 0-2Zm3.98 2a1 1 0 0 1 0-2H21a1 1 0 0 1 0 2ZM3.01 6a1 1 0 0 1 0 2H3a1 1 0 0 1 0-2Zm9 0a1 1 0 0 1 0 2H12a1 1 0 0 1 0-2Zm8.98 2a1 1 0 0 1 0-2H21a1 1 0 0 1 0 2ZM3.01 11a1 1 0 0 1 0 2H3a1 1 0 0 1 0-2Zm4 0a1 1 0 0 1 0 2H7a1 1 0 0 1 0-2Zm5 0a1 1 0 0 1 0 2H12a1 1 0 0 1 0-2Zm5 0a1 1 0 0 1 0 2H17a1 1 0 0 1 0-2Zm3.98 2a1 1 0 0 1 0-2H21a1 1 0 0 1 0 2ZM3.01 16a1 1 0 0 1 0 2H3a1 1 0 0 1 0-2Zm9 0a1 1 0 0 1 0 2H12a1 1 0 0 1 0-2Zm8.98 2a1 1 0 0 1 0-2H21a1 1 0 0 1 0 2Z");
}

.cuyn6tgcc {
  fill: currentColor;
}

.xpsyq_t_e {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M3 20h18a1 1 0 0 1 0 2H3a1 1 0 0 1 0-2");
}
</style><g class="cuyn6tgcc"><path class="xpsyq_t_e"/><path class="cq7dfnbet"/></g>`,
		"fallback": "coolicons:border-bottom-bulk-sharp",
	});
}

export default Component;
