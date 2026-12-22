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

.isec0obzi {
  d: path("m13 17.586l1.293-1.293A1 1 0 0 1 15 16h5V6h-7ZM12 4h9a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1h-5.586l-2.707 2.707a1 1 0 0 1-1.414 0L8.586 18H3a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1Zm-1 2H4v10h5c.265 0 .52.105.707.293L11 17.586Z");
}

.x8pjqrb-o {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M8.586 18H3a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1h-5.586l-2.707 2.707a1 1 0 0 1-1.414 0ZM11 15a1 1 0 0 0 2 0V6a1 1 0 0 0-2 0Z");
}
</style><g class="cuyn6tgcc"><path class="x8pjqrb-o"/><path class="isec0obzi"/></g>`,
		"fallback": "coolicons:book-open-bulk-sharp",
	});
}

export default Component;
