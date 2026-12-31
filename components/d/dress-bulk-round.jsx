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

.llpx7nb2c {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M7.019 2.804A1 1 0 0 1 9 3c0 .796.316 1.559.879 2.121A3 3 0 0 0 15 3a1 1 0 0 1 1.981-.196l.865 4.327c.131.654.04 1.333-.258 1.93l-1.458 2.914l2.802 5.043A3.352 3.352 0 0 1 16 22H8a3.353 3.353 0 0 1-2.932-4.982l2.802-5.043l-1.458-2.914a3 3 0 0 1-.258-1.93Z");
}

.zoty4-bai {
  d: path("M9 11h6a1 1 0 0 1 0 2H9a1 1 0 0 1 0-2");
}
</style><g class="cuyn6tgcc"><path class="llpx7nb2c"/><path class="zoty4-bai"/></g>`,
		"fallback": "coolicons:dress-bulk-round",
	});
}

export default Component;
