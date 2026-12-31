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
		"content": `<style>.b0zc4_cdm {
  d: path("M9.707 10.707a.999.999 0 1 1-1.414-1.414l2-2a.999.999 0 1 1 1.414 1.414Zm3 3a.999.999 0 1 1-1.414-1.414l2-2a.999.999 0 1 1 1.414 1.414ZM18 19H6a4 4 0 0 1-4-4v-1a1 1 0 0 1 2 0v1a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2a1 1 0 0 1 2 0a3.98 3.98 0 0 1-1.172 2.828A3.98 3.98 0 0 1 18 19");
}

.cuyn6tgcc {
  fill: currentColor;
}

.dzb-3q_jx {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M2 15V7a1.002 1.002 0 0 1 1.707-.707c.545.544 1.342 1.193 2.169 1.09c.96-.121 1.798-1.198 2.292-1.938a1 1 0 0 1 1.472-.213l5.784 4.82c2.058.315 4.775.922 5.974 2.801c.409.642.602 1.389.602 2.147a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4");
}
</style><g class="cuyn6tgcc"><path class="dzb-3q_jx"/><path class="b0zc4_cdm"/></g>`,
		"fallback": "coolicons:shoe-bulk-round",
	});
}

export default Component;
