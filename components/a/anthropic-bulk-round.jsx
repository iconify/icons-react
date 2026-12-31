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
		"content": `<style>.bjs8jnbhl {
  d: path("m2.622 18.629l5.6-14a.998.998 0 0 1 1.856 0l3.9 9.749l.001.001l1.699 4.25a.998.998 0 1 1-1.856.742l-1.449-3.621H5.927l-1.449 3.621a.998.998 0 1 1-1.856-.742m13.156-14l5.6 14a.998.998 0 1 1-1.856.742l-5.6-14a.998.998 0 1 1 1.856-.742m-4.205 9.121L9.15 7.693L6.727 13.75Z");
}

.cuyn6tgcc {
  fill: currentColor;
}

.xtion8bix {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M5.25 14.75L9.15 5l3.9 9.75Z");
}
</style><g class="cuyn6tgcc"><path class="xtion8bix"/><path class="bjs8jnbhl"/></g>`,
		"fallback": "coolicons:anthropic-bulk-round",
	});
}

export default Component;
