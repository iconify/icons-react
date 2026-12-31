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

.gp_-ecbwv {
  d: path("M16 7.5v1.125c-.001 2.409-1.475 4.097-3.594 5.039a1 1 0 0 1-.812 0C9.475 12.722 8.001 11.034 8 8.625V7.5c0-.759.616-1.375 1.375-1.375c.747 0 1.424-.413 1.974-.884a1 1 0 0 1 1.302 0c.55.471 1.227.884 1.974.884c.759 0 1.375.616 1.375 1.375M21 22H3a1 1 0 0 1 0-2h6v-1a3 3 0 1 1 6 0v1h6a1 1 0 0 1 0 2m-8-2v-1a1 1 0 0 0-2 0v1Z");
}

.uuittcc3u {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M19 22H5a1 1 0 0 1-1-1V7a5 5 0 0 1 5-5h6a5 5 0 0 1 5 5v14a1 1 0 0 1-1 1");
}
</style><g class="cuyn6tgcc"><path class="uuittcc3u"/><path class="gp_-ecbwv"/></g>`,
		"fallback": "coolicons:police-station-alt-bulk-round",
	});
}

export default Component;
