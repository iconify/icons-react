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
		"content": `<style>.axcf-wb4p {
  stroke-opacity: 0.4;
  d: path("m2 2l20 20");
}

.n6oe4cp9u {
  d: path("m8 16l4-4v7c0 .369.631.369 1 0l3-3M12 6V5c0-.369.631-.369 1 0l2 2a1.414 1.414 0 0 1 0 2");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="nrj6p8qat"><path class="axcf-wb4p"/><path class="n6oe4cp9u"/></g>`,
		"fallback": "coolicons:bluetooth-off-duocolor",
	});
}

export default Component;
