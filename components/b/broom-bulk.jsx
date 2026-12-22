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

.odthb3bgb {
  d: path("M13 12a1 1 0 0 1-2 0V3a1 1 0 0 1 2 0Zm-4 5a1 1 0 0 1 2 0v3a1 1 0 0 1-2 0Zm4 0a1 1 0 0 1 2 0v3a1 1 0 0 1-2 0Z");
}

.zs58z-b9t {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M19 21H5a1.616 1.616 0 0 1-1.447-2.342l3.276-6.552A2 2 0 0 1 8.618 11h6.764a2 2 0 0 1 1.789 1.106l3.276 6.552A1.618 1.618 0 0 1 19 21");
}
</style><g class="cuyn6tgcc"><path class="zs58z-b9t"/><path class="odthb3bgb"/></g>`,
		"fallback": "coolicons:broom-bulk",
	});
}

export default Component;
