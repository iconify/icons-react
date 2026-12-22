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

.riis51qtn {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M2 12C2 6.477 6.477 2 12 2s10 4.477 10 10s-4.477 10-10 10S2 17.523 2 12");
}

.rxhpct3vf {
  d: path("M11 11H9a1 1 0 0 1-1-1V8a1 1 0 0 1 1.99-.144a4.606 4.606 0 0 1 5.842 1.589a1 1 0 0 1-1.664 1.11a2.59 2.59 0 0 0-2.367-1.153A1.002 1.002 0 0 1 11 11m1.199 3.598A1.002 1.002 0 0 1 13 13h2.009A1 1 0 0 1 16 14v2a1 1 0 0 1-1.99.144a4.606 4.606 0 0 1-5.842-1.589a1 1 0 0 1 1.664-1.11a2.59 2.59 0 0 0 2.367 1.153");
}
</style><g class="cuyn6tgcc"><path class="riis51qtn"/><path class="rxhpct3vf"/></g>`,
		"fallback": "coolicons:circle-reload-bulk-sharp",
	});
}

export default Component;
