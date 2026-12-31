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

.vv0dhxbvc {
  d: path("m4.447 11.106l8 4a1 1 0 1 1-.894 1.788l-8-4a1 1 0 1 1 .894-1.788m0 4l8 4a1 1 0 1 1-.894 1.788l-8-4a1 1 0 1 1 .894-1.788M15 17h6a1 1 0 0 1 0 2h-6a1 1 0 0 1 0-2");
}

.z_7twmbjx {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("m7.553 5.106l4-2a1 1 0 0 1 .894 0l6 3a2.116 2.116 0 0 1 0 3.788l-6 3a1 1 0 0 1-.894 0l-6-3a2.116 2.116 0 0 1 0-3.788Z");
}
</style><g class="cuyn6tgcc"><path class="z_7twmbjx"/><path class="vv0dhxbvc"/></g>`,
		"fallback": "coolicons:layers-minus-bulk-round",
	});
}

export default Component;
