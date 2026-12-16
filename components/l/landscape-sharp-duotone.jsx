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
		"content": `<style>.axpjqzgmd {
  d: path("M12 7C13.6569 7 15 8.3431 15 10C15 11.6569 13.6569 13 12 13C10.3431 13 9 11.6569 9 10C9 8.3431 10.3431 7 12 7ZM7.101 19C7.5762 16.672 9.624 15 12 15C14.376 15 16.4238 16.672 16.899 19L7.101 19Z");
}

.cuyn6tgcc {
  fill: currentColor;
}

.g045olbtk {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M1 4C1 3.4477 1.4477 3 2 3L22 3C22.5523 3 23 3.4477 23 4L23 20C23 20.5523 22.5523 21 22 21L2 21C1.4477 21 1 20.5523 1 20L1 4Z");
}
</style><g class="cuyn6tgcc"><path class="g045olbtk"/><path class="axpjqzgmd"/></g>`,
		"fallback": "keyline-icons:landscape-sharp-duotone",
	});
}

export default Component;
