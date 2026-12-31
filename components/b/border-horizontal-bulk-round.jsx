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

.maa47xbfa {
  d: path("M3.01 2a1 1 0 0 1 0 2H3a1 1 0 0 1 0-2Zm4 0a1 1 0 0 1 0 2H7a1 1 0 0 1 0-2Zm5 0a1 1 0 0 1 0 2H12a1 1 0 0 1 0-2Zm5 0a1 1 0 0 1 0 2H17a1 1 0 0 1 0-2Zm3.98 2a1 1 0 0 1 0-2H21a1 1 0 0 1 0 2ZM3.01 6a1 1 0 0 1 0 2H3a1 1 0 0 1 0-2Zm9 0a1 1 0 0 1 0 2H12a1 1 0 0 1 0-2Zm8.98 2a1 1 0 0 1 0-2H21a1 1 0 0 1 0 2ZM3.01 16a1 1 0 0 1 0 2H3a1 1 0 0 1 0-2Zm9 0a1 1 0 0 1 0 2H12a1 1 0 0 1 0-2Zm8.98 2a1 1 0 0 1 0-2H21a1 1 0 0 1 0 2ZM3.01 20a1 1 0 0 1 0 2H3a1 1 0 0 1 0-2Zm4 0a1 1 0 0 1 0 2H7a1 1 0 0 1 0-2Zm5 0a1 1 0 0 1 0 2H12a1 1 0 0 1 0-2Zm5 0a1 1 0 0 1 0 2H17a1 1 0 0 1 0-2Zm3.98 2a1 1 0 0 1 0-2H21a1 1 0 0 1 0 2Z");
}

.tvkuwwubr {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M3 11h18a1 1 0 0 1 0 2H3a1 1 0 0 1 0-2");
}
</style><g class="cuyn6tgcc"><path class="tvkuwwubr"/><path class="maa47xbfa"/></g>`,
		"fallback": "coolicons:border-horizontal-bulk-round",
	});
}

export default Component;
