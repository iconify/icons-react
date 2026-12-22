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

.q-jfozbyc {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M6 3h12a4 4 0 0 1 3.903 3.125a4 4 0 0 1-3.71 4.874l-.05.001H6a4 4 0 0 1 0-8m5.077 18H6a4 4 0 0 1 0-8h6.337a1 1 0 0 1 .942 1.336a5 5 0 0 0-.281 1.39a1 1 0 0 1-.164.492a5.03 5.03 0 0 0-.771 3.617a.998.998 0 0 1-.986 1.165");
}

.sqqysab0l {
  d: path("M8 7a1 1 0 1 1-2 0a1 1 0 0 1 2 0m13 9.764A3 3 0 0 1 19 22h-2a3 3 0 0 1-2-5.236V16a3 3 0 1 1 6 0ZM19 16a1 1 0 0 0-2 0ZM8 17a1 1 0 1 1-2 0a1 1 0 0 1 2 0");
}
</style><g class="cuyn6tgcc"><path class="q-jfozbyc"/><path class="sqqysab0l"/></g>`,
		"fallback": "coolicons:server-lock-corner-bulk-round",
	});
}

export default Component;
