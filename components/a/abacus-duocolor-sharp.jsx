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
		"content": `<style>.ku-s6ie-c {
  stroke-opacity: 0.4;
  d: path("M8 5v2m0 0v2m4-4v2m0 0v2m0 4v2m0 0v2m4-4v2m0 0v2");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.qbxs2vb8w {
  d: path("M4 3v18M20 3v18M3 21h18M4 7h16M4 15h16");
}
</style><g class="nrj6p8qat"><path class="ku-s6ie-c"/><path class="qbxs2vb8w"/></g>`,
		"fallback": "coolicons:abacus-duocolor-sharp",
	});
}

export default Component;
