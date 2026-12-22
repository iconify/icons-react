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

.dk1ei-b4r {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M15.293 3.293a3.83 3.83 0 1 1 5.416 5.416a3.83 3.83 0 0 1-5.416-5.416");
}

.nf-ain6zl {
  d: path("m16.338 9.45l-3.493 6.287A2.74 2.74 0 0 1 8.8 16.6l-1.012-.759a1 1 0 0 0-1.307.093l-2.774 2.773a.999.999 0 1 1-1.414-1.414l2.773-2.773v-.001a3 3 0 0 1 3.922-.278L10 15a.744.744 0 0 0 1.036-.14h.001a1 1 0 0 0 .06-.093l3.702-6.665a3.83 3.83 0 1 1 1.539 1.348m.973-1.755a1.83 1.83 0 1 0 1.376-3.39a1.83 1.83 0 0 0-1.376 3.39");
}
</style><g class="cuyn6tgcc"><path class="dk1ei-b4r"/><path class="nf-ain6zl"/></g>`,
		"fallback": "coolicons:chart-sparkline-bulk",
	});
}

export default Component;
