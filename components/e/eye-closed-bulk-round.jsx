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

.vx3gfybsl {
  d: path("M20.279 11.108A10.75 10.75 0 0 1 2.077 8.385a1 1 0 0 1 1.846-.77A8.75 8.75 0 0 0 12 13a8.75 8.75 0 0 0 8.077-5.385a1.002 1.002 0 0 1 1.632-.321a1 1 0 0 1 .214 1.091a10.7 10.7 0 0 1-1.644 2.723");
}

.y_xbgobzv {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M4.832 15.555a1 1 0 0 1-1.664-1.11l2-3a1 1 0 0 1 1.664 1.11Zm16-1.11a1 1 0 0 1-1.664 1.11l-2-3a1 1 0 0 1 1.664-1.11ZM9.949 17.316a1.001 1.001 0 0 1-1.898-.632l1-3a1.001 1.001 0 0 1 1.898.632Zm6-.632a1.001 1.001 0 0 1-1.898.632l-1-3a1.001 1.001 0 0 1 1.898-.632Z");
}
</style><g class="cuyn6tgcc"><path class="y_xbgobzv"/><path class="vx3gfybsl"/></g>`,
		"fallback": "coolicons:eye-closed-bulk-round",
	});
}

export default Component;
