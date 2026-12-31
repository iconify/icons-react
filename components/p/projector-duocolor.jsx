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
		"content": `<style>.dwjsr-b7u {
  d: path("M18 8h1a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-6a2 2 0 0 1 2-2h5m-3 4v2m0 4l-1 2m11-2l1 2");
}

.h9-vlrb7w {
  stroke-opacity: 0.4;
  d: path("M10 8a4 4 0 1 0 8 0a4 4 0 0 0-8 0m4 0h.01");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="nrj6p8qat"><path class="h9-vlrb7w"/><path class="dwjsr-b7u"/></g>`,
		"fallback": "coolicons:projector-duocolor",
	});
}

export default Component;
