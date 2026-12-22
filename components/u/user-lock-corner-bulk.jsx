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

.gzqm6kbfg {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M4 7a5 5 0 1 1 10.001.001A5 5 0 0 1 4 7m8 11v2c-.002.268.023.538.075.8a1 1 0 0 1-.98 1.2H3a1 1 0 0 1-1-1a6.9 6.9 0 0 1 .874-3.386a6.9 6.9 0 0 1 2.402-2.541a6.9 6.9 0 0 1 3.335-1.061a6.9 6.9 0 0 1 3.433.683a1 1 0 0 1 .443 1.381A3.96 3.96 0 0 0 12 18");
}

.yh0m_cbcj {
  d: path("M15 16.267V16a3 3 0 1 1 6 0v.267A2 2 0 0 1 22 18v2a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2v-2c0-.715.38-1.376 1-1.733M2.55 18.275a7.03 7.03 0 0 1 3.725-3.725A6.9 6.9 0 0 1 9 14a6.9 6.9 0 0 1 3.051.698a1 1 0 1 1-.872 1.8A4.94 4.94 0 0 0 9 16a4.995 4.995 0 0 0-5 5a1 1 0 0 1-2 0a6.9 6.9 0 0 1 .55-2.725M17 16h2a1 1 0 0 0-2 0");
}
</style><g class="cuyn6tgcc"><path class="gzqm6kbfg"/><path class="yh0m_cbcj"/></g>`,
		"fallback": "coolicons:user-lock-corner-bulk",
	});
}

export default Component;
