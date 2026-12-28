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

.f4lqmzoyy {
  d: path("M11.5858 2L14.4142 2L2 14.4142L2 11.5858ZM17.5858 2L20.4142 2L2 20.4142L2 17.5858ZM22 3.5858L22 6.4142L6.4142 22L3.5858 22ZM22 9.5858L22 12.4142L12.4142 22L9.5858 22Z");
}

.tx8hgqbsf {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M2 3C2 2.4477 2.4477 2 3 2L21 2C21.5523 2 22 2.4477 22 3L22 21C22 21.5523 21.5523 22 21 22L3 22C2.4477 22 2 21.5523 2 21Z");
}
</style><g class="cuyn6tgcc"><path class="tx8hgqbsf"/><path class="f4lqmzoyy"/></g>`,
		"fallback": "keyline-icons:square-stripes-sharp-duotone",
	});
}

export default Component;
