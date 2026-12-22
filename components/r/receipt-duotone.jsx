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
		"content": `<style>.ft5dv1b6b {
  fill: none;
}

.iij7ejalm {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M12 3h6a2 2 0 0 1 2 2v15c0 .46-.483.758-.894.553l-2.659-1.33a1 1 0 0 0-.894 0l-3.106 1.553a1 1 0 0 1-.894 0l-3.106-1.552a1 1 0 0 0-.894 0l-2.659 1.329A.618.618 0 0 1 4 20V5a2 2 0 0 1 2-2zM8 7h8m-8 4h8m-8 4h4");
}

.k1_hw1r2a {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M18 3a2 2 0 0 1 2 2v15a.62.62 0 0 1-.894.553l-2.659-1.329a1 1 0 0 0-.894 0l-3.106 1.552a1 1 0 0 1-.894 0l-3.106-1.552a1 1 0 0 0-.894 0l-2.659 1.329A.62.62 0 0 1 4 20V5a2 2 0 0 1 2-2Z");
}
</style><g class="ft5dv1b6b"><path class="k1_hw1r2a"/><path class="iij7ejalm"/></g>`,
		"fallback": "coolicons:receipt-duotone",
	});
}

export default Component;
