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
		"content": `<style>.a8etrcc0m {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M7.445 2.168A1 1 0 0 1 8 2h8a1 1 0 0 1 .555.168l2.31 1.54a3 3 0 0 1 1.278 1.908l1.651 8.253a2 2 0 0 1-1.477 2.332l-2.317.58V19a3 3 0 0 1-3 3H9a3 3 0 0 1-3-3v-2.219l-2.317-.58a2 2 0 0 1-1.477-2.332l1.651-8.253a3 3 0 0 1 1.278-1.908Z");
}

.cuyn6tgcc {
  fill: currentColor;
}

.v-mspybio {
  d: path("m12 7.197l3.168-4.752a1 1 0 0 1 1.664 1.11L13 9.303V21a1 1 0 0 1-2 0V9.303L7.168 3.555a1 1 0 0 1 1.664-1.11ZM8 16a1 1 0 0 1-2 0v-3a1 1 0 0 1 2 0Zm10 0a1 1 0 0 1-2 0v-3a1 1 0 0 1 2 0Z");
}
</style><g class="cuyn6tgcc"><path class="a8etrcc0m"/><path class="v-mspybio"/></g>`,
		"fallback": "coolicons:jacket-bulk-round",
	});
}

export default Component;
