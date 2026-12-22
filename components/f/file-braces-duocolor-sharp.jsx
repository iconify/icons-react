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
		"content": `<style>.cesmxqb_w {
  d: path("M13 3H5v18h14V9m-6-6l6 6m-6-6v6h6");
}

.nqsw0k2hn {
  stroke-opacity: 0.4;
  d: path("M10 12H9v2l-1 1l1 1v2h1m4-6h1v2l1 1l-1 1v2h-1");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="nrj6p8qat"><path class="nqsw0k2hn"/><path class="cesmxqb_w"/></g>`,
		"fallback": "coolicons:file-braces-duocolor-sharp",
	});
}

export default Component;
