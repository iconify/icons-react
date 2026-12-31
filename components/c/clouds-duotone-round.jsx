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
		"content": `<style>.dzwxrac-k {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M6.111 21a3.111 3.111 0 0 1 0-6.222c1.556-4.667 8.556-3.889 8.556 1.555a2.334 2.334 0 0 1 0 4.667Z");
}

.ft5dv1b6b {
  fill: none;
}

.o011xtb6s {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M6.111 21a3.111 3.111 0 1 1 0-6.222c1.556-4.667 8.556-3.89 8.556 1.555a2.333 2.333 0 0 1 0 4.667Zm1.02-12.674a3.11 3.11 0 0 1 2.98-2.215c1.556-4.667 8.556-3.889 8.556 1.556a2.333 2.333 0 0 1 0 4.666");
}
</style><g class="ft5dv1b6b"><path class="dzwxrac-k"/><path class="o011xtb6s"/></g>`,
		"fallback": "coolicons:clouds-duotone-round",
	});
}

export default Component;
