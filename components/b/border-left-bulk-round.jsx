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

.q2j9wf_2k {
  d: path("M7.01 2a1 1 0 0 1 0 2H7a1 1 0 0 1 0-2Zm5 0a1 1 0 0 1 0 2H12a1 1 0 0 1 0-2Zm5 0a1 1 0 0 1 0 2H17a1 1 0 0 1 0-2Zm3.98 2a1 1 0 0 1 0-2H21a1 1 0 0 1 0 2Zm-8.98 2a1 1 0 0 1 0 2H12a1 1 0 0 1 0-2Zm8.98 2a1 1 0 0 1 0-2H21a1 1 0 0 1 0 2ZM7.01 11a1 1 0 0 1 0 2H7a1 1 0 0 1 0-2Zm5 0a1 1 0 0 1 0 2H12a1 1 0 0 1 0-2Zm5 0a1 1 0 0 1 0 2H17a1 1 0 0 1 0-2Zm3.98 2a1 1 0 0 1 0-2H21a1 1 0 0 1 0 2Zm-8.98 3a1 1 0 0 1 0 2H12a1 1 0 0 1 0-2Zm8.98 2a1 1 0 0 1 0-2H21a1 1 0 0 1 0 2ZM7.01 20a1 1 0 0 1 0 2H7a1 1 0 0 1 0-2Zm5 0a1 1 0 0 1 0 2H12a1 1 0 0 1 0-2Zm5 0a1 1 0 0 1 0 2H17a1 1 0 0 1 0-2Zm3.98 2a1 1 0 0 1 0-2H21a1 1 0 0 1 0 2Z");
}

.t6g54fv7j {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M4 3v18a1 1 0 0 1-2 0V3a1 1 0 0 1 2 0");
}
</style><g class="cuyn6tgcc"><path class="t6g54fv7j"/><path class="q2j9wf_2k"/></g>`,
		"fallback": "coolicons:border-left-bulk-round",
	});
}

export default Component;
