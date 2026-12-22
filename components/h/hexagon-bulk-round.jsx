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

.ow6u5pxjg {
  d: path("M21 15c0 1.693-1.069 3.152-2.553 3.894l-4 2a5.47 5.47 0 0 1-4.894 0l-4-2C4.069 18.152 3 16.693 3 15V9c0-1.693 1.069-3.152 2.553-3.894l4-2a5.47 5.47 0 0 1 4.894 0l4 2C19.931 5.848 21 7.307 21 9Zm-2-6c0-.926-.649-1.706-1.447-2.106l-4-2a3.48 3.48 0 0 0-3.106 0l-4 2C5.649 7.294 5 8.074 5 9v6c0 .926.649 1.706 1.447 2.106l4 2a3.48 3.48 0 0 0 3.106 0l4-2C18.351 16.706 19 15.926 19 15Z");
}

.q1ndt2nsh {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M21 9v6c0 1.693-1.069 3.152-2.553 3.894l-4 2a5.47 5.47 0 0 1-4.894 0l-4-2C4.069 18.152 3 16.693 3 15V9c0-1.693 1.069-3.152 2.553-3.894l4-2a5.47 5.47 0 0 1 4.894 0l4 2C19.931 5.848 21 7.307 21 9");
}
</style><g class="cuyn6tgcc"><path class="q1ndt2nsh"/><path class="ow6u5pxjg"/></g>`,
		"fallback": "coolicons:hexagon-bulk-round",
	});
}

export default Component;
