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

.f94xk8bps {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("m19.976 12.217l-1.652 7.434A3 3 0 0 1 15.396 22H5a2.604 2.604 0 0 1-2.542-3.169L5.676 4.349A3 3 0 0 1 8.604 2H19a2.604 2.604 0 0 1 2.542 3.169Z");
}

.rw4k_z5qd {
  d: path("M18.324 19.651A3 3 0 0 1 15.396 22H5a2.604 2.604 0 0 1-2.542-3.169L5.676 4.349A3 3 0 0 1 8.604 2H19a2.604 2.604 0 0 1 2.542 3.169ZM19.59 4.735A.602.602 0 0 0 19 4H8.604c-.468 0-.874.326-.976.783L4.41 19.265A.602.602 0 0 0 5 20h10.396c.468 0 .874-.326.976-.783Z");
}
</style><g class="cuyn6tgcc"><path class="f94xk8bps"/><path class="rw4k_z5qd"/></g>`,
		"fallback": "coolicons:parallelogram-bulk-round",
	});
}

export default Component;
