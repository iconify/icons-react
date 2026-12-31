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

.p165onb4k {
  d: path("m4.447 11.106l8 4a1 1 0 1 1-.894 1.788l-8-4a1 1 0 1 1 .894-1.788M19 15v2h2a1 1 0 0 1 0 2h-2v2a1 1 0 0 1-2 0v-2h-2a1 1 0 0 1 0-2h2v-2a1 1 0 0 1 2 0m-14.553.106l8 4a1 1 0 1 1-.894 1.788l-8-4a1 1 0 1 1 .894-1.788");
}

.z_7twmbjx {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("m7.553 5.106l4-2a1 1 0 0 1 .894 0l6 3a2.116 2.116 0 0 1 0 3.788l-6 3a1 1 0 0 1-.894 0l-6-3a2.116 2.116 0 0 1 0-3.788Z");
}
</style><g class="cuyn6tgcc"><path class="z_7twmbjx"/><path class="p165onb4k"/></g>`,
		"fallback": "coolicons:layers-plus-bulk-round",
	});
}

export default Component;
