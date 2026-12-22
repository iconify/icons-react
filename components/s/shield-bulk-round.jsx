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

.lnef9ckzr {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M8 2h8a5 5 0 0 1 5 5v3c-.001 5.712-3.495 9.647-8.594 11.914a1 1 0 0 1-.812 0C6.495 19.647 3.001 15.712 3 10V7a5 5 0 0 1 5-5");
}

.t-orz0oea {
  d: path("M16 2a5 5 0 0 1 5 5v3c-.001 5.712-3.495 9.647-8.594 11.914a1 1 0 0 1-.812 0C6.495 19.647 3.001 15.712 3 10V7a5 5 0 0 1 5-5ZM8 4a3 3 0 0 0-3 3v3c.001 4.767 2.874 7.952 7 9.9c4.126-1.948 6.999-5.133 7-9.9V7a3 3 0 0 0-3-3Z");
}
</style><g class="cuyn6tgcc"><path class="lnef9ckzr"/><path class="t-orz0oea"/></g>`,
		"fallback": "coolicons:shield-bulk-round",
	});
}

export default Component;
