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
		"content": `<style>.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.ovt0ej9rk {
  d: path("M11.471 21H3V3h18v8.471M3 16l5-5l3.737 3.737M12 8a1 1 0 1 0 2 0a1 1 0 0 0-2 0");
}

.ozn_t7bmd {
  stroke-opacity: 0.4;
  d: path("M20 20a2.828 2.828 0 1 1-4-4a2.828 2.828 0 0 1 4 4m0 0l2 2");
}
</style><g class="nrj6p8qat"><path class="ozn_t7bmd"/><path class="ovt0ej9rk"/></g>`,
		"fallback": "coolicons:image-search-corner-duocolor-sharp",
	});
}

export default Component;
