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
		"content": `<style>.bp8jfoisl {
  d: path("M5 4c.351 0 .677.184.857.486L8.566 9H21a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1h-5.586l-4.707 4.707A1 1 0 0 1 10 20H8a1 1 0 0 1-.928-1.371L8.523 15H5a1 1 0 0 1-.976-.783l-2-9A1 1 0 0 1 3 4Zm-.753 2l1.555 7H10a1 1 0 0 1 .928 1.371L9.477 18h.109l4.707-4.707A1 1 0 0 1 15 13h5v-2H8a1 1 0 0 1-.857-.486L4.434 6Z");
}

.cuyn6tgcc {
  fill: currentColor;
}

.khtegc9el {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M5 4c.351 0 .677.184.857.486L8.566 9H21a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1h-5.586l-4.707 4.707A1 1 0 0 1 10 20H8a1 1 0 0 1-.928-1.371L8.523 15H5a1 1 0 0 1-.976-.783l-2-9A1 1 0 0 1 3 4Z");
}
</style><g class="cuyn6tgcc"><path class="khtegc9el"/><path class="bp8jfoisl"/></g>`,
		"fallback": "coolicons:plane-side-bulk-sharp",
	});
}

export default Component;
