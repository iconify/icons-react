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

.ur531ihkx {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M13 12L13 20C13 20.5523 12.5523 21 12 21L7 21C6.4477 21 6 20.5523 6 20L6 4C6 3.4477 6.4477 3 7 3L12 3C12.5523 3 13 3.4477 13 4ZM22 12L22 16C22 16.5523 21.5523 17 21 17L16 17C15.4477 17 15 16.5523 15 16L15 8C15 7.4477 15.4477 7 16 7L21 7C21.5523 7 22 7.4477 22 8Z");
}

.yqilfvb-j {
  d: path("M4 1L4 23L2 23L2 1Z");
}
</style><g class="cuyn6tgcc"><path class="ur531ihkx"/><path class="yqilfvb-j"/></g>`,
		"fallback": "keyline-icons:align-horizontal-justify-start-sharp-duotone",
	});
}

export default Component;
