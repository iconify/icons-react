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
		"content": `<style>.bzp0z1r8i {
  d: path("M13 3H9a4 4 0 0 0-4 4v10a4 4 0 0 0 4 4h2m8-10V9m-6-6l6 6m-6-6v4a2 2 0 0 0 2 2h4");
}

.g8js1_qwc {
  stroke-opacity: 0.4;
  d: path("m21 15l-6 6m0-6h.01M21 21h-.01");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="nrj6p8qat"><path class="g8js1_qwc"/><path class="bzp0z1r8i"/></g>`,
		"fallback": "coolicons:file-percent-corner-duocolor-round",
	});
}

export default Component;
