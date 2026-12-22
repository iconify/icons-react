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

.d_q2iebcv {
  d: path("M12 5c1.317 0 2.748.335 3.707 1.293l2 2a5.243 5.243 0 0 1 0 7.414l-2 2C14.748 18.665 13.317 19 12 19H8a5 5 0 0 1-5-5v-4a5 5 0 0 1 5-5ZM8 7a3 3 0 0 0-3 3v4a3 3 0 0 0 3 3h4c.749 0 1.737-.152 2.293-.707l2-2a3.243 3.243 0 0 0 0-4.586l-2-2C13.737 7.152 12.749 7 12 7Z");
}

.u6y4fvksn {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M8 5h4c1.317 0 2.748.335 3.707 1.293l2 2a5.243 5.243 0 0 1 0 7.414l-2 2C14.748 18.665 13.317 19 12 19H8a5 5 0 0 1-5-5v-4a5 5 0 0 1 5-5");
}
</style><g class="cuyn6tgcc"><path class="u6y4fvksn"/><path class="d_q2iebcv"/></g>`,
		"fallback": "coolicons:label-bulk-round",
	});
}

export default Component;
