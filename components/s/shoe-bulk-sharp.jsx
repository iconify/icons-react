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

.gmiwumgfi {
  d: path("M9.707 10.707a.999.999 0 1 1-1.414-1.414l2-2a.999.999 0 1 1 1.414 1.414Zm3 3a.999.999 0 1 1-1.414-1.414l2-2a.999.999 0 1 1 1.414 1.414ZM22 18a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1v-4a1 1 0 0 1 2 0v3h16v-2a1 1 0 0 1 2 0Z");
}

.ru52leebs {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M2 18V7a1.002 1.002 0 0 1 1.707-.707c.545.544 1.342 1.193 2.169 1.09c.96-.121 1.798-1.198 2.292-1.938a1 1 0 0 1 1.472-.213l5.784 4.82c2.058.315 4.775.922 5.974 2.801c.409.642.602 1.389.602 2.147v3a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1");
}
</style><g class="cuyn6tgcc"><path class="ru52leebs"/><path class="gmiwumgfi"/></g>`,
		"fallback": "coolicons:shoe-bulk-sharp",
	});
}

export default Component;
