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
		"content": `<style>.b227960-p {
  d: path("M21 2a1.002 1.002 0 0 1 .976 1.217l-4 18A1 1 0 0 1 17 22H3a1.002 1.002 0 0 1-.976-1.217l4-18A1 1 0 0 1 7 2ZM7.802 4L4.247 20h11.951l3.555-16Z");
}

.cuyn6tgcc {
  fill: currentColor;
}

.q3kuelbkn {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M7 2h14a1.002 1.002 0 0 1 .976 1.217l-4 18A1 1 0 0 1 17 22H3a1.002 1.002 0 0 1-.976-1.217l4-18A1 1 0 0 1 7 2");
}
</style><g class="cuyn6tgcc"><path class="q3kuelbkn"/><path class="b227960-p"/></g>`,
		"fallback": "coolicons:parallelogram-bulk-sharp",
	});
}

export default Component;
