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
		"content": `<style>.mjs_0_bsk {
  d: path("M3 8h11v13H3Z");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.rk7i5qwxk {
  stroke-opacity: 0.4;
  d: path("M10.214 3L21 5.157l-2.55 12.748");
}
</style><g class="nrj6p8qat"><path class="rk7i5qwxk"/><path class="mjs_0_bsk"/></g>`,
		"fallback": "coolicons:cards-duocolor-sharp",
	});
}

export default Component;
