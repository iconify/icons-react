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
		"content": `<style>.b-0e_w7px {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("m15.14 15.258l1.492 4.477a1.413 1.413 0 0 1-1.974 1.712L12 20.118l-2.658 1.329a1.415 1.415 0 0 1-1.974-1.712l1.492-4.477A7.003 7.003 0 0 1 12 2a7.002 7.002 0 0 1 3.14 13.258");
}

.cuyn6tgcc {
  fill: currentColor;
}

.h1ops2dkd {
  d: path("M16.633 19.735a1.414 1.414 0 0 1-1.974 1.712L12 20.119l-2.659 1.328a1.414 1.414 0 0 1-1.974-1.711l1.684-5.052a1.001 1.001 0 0 1 1.898.632l-1.237 3.71l1.393-.696a2 2 0 0 1 1.789 0l1.394.696l-1.237-3.71a1.001 1.001 0 0 1 1.898-.632Z");
}
</style><g class="cuyn6tgcc"><path class="b-0e_w7px"/><path class="h1ops2dkd"/></g>`,
		"fallback": "coolicons:award-bulk",
	});
}

export default Component;
