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

.lhlr0-ejh {
  d: path("M21.591 16.488A2.999 2.999 0 0 1 19 21H5a2.999 2.999 0 0 1-2.591-4.512l7-12a3 3 0 0 1 5.182 0ZM11.136 5.496l-7 12A1.002 1.002 0 0 0 5 19h14a.998.998 0 0 0 .864-1.504l-7-12a1 1 0 0 0-1.728 0");
}

.q_ntab3ct {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("m14.591 4.488l7 12A2.999 2.999 0 0 1 19 21H5a2.999 2.999 0 0 1-2.591-4.512l7-12a3 3 0 0 1 5.182 0");
}
</style><g class="cuyn6tgcc"><path class="q_ntab3ct"/><path class="lhlr0-ejh"/></g>`,
		"fallback": "coolicons:triangle-bulk",
	});
}

export default Component;
