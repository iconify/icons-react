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

.qb3uprb8d {
  d: path("M6 8h12a1 1 0 0 1 0 2H6a1 1 0 0 1 0-2");
}

.v_3wzacvv {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M6 4h12a1 1 0 0 1 1 1v3.853l2.958 9.86A1 1 0 0 1 21 20h-7a1 1 0 0 1-.928-.629L12 16.693l-1.072 2.678A1 1 0 0 1 10 20H3a.997.997 0 0 1-.958-1.287L5 8.853V5a1 1 0 0 1 1-1");
}
</style><g class="cuyn6tgcc"><path class="v_3wzacvv"/><path class="qb3uprb8d"/></g>`,
		"fallback": "coolicons:shorts-bulk-sharp",
	});
}

export default Component;
