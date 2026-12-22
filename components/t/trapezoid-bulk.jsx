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
		"content": `<style>.cptnt-hqp {
  d: path("M20.434 5.85A2 2 0 0 1 22 7.802v8.396a2 2 0 0 1-1.566 1.952L4.193 21.759A1.8 1.8 0 0 1 2 20V4a1.8 1.8 0 0 1 2.193-1.759ZM4 4.247v15.506l16-3.555V7.802Z");
}

.cuyn6tgcc {
  fill: currentColor;
}

.ohabzqbda {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("m12.217 4.024l8.217 1.826A2 2 0 0 1 22 7.802v8.396a2 2 0 0 1-1.566 1.952L4.193 21.759A1.8 1.8 0 0 1 2 20V4a1.8 1.8 0 0 1 2.193-1.759Z");
}
</style><g class="cuyn6tgcc"><path class="ohabzqbda"/><path class="cptnt-hqp"/></g>`,
		"fallback": "coolicons:trapezoid-bulk",
	});
}

export default Component;
