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
		"content": `<style>.gr8h75bhi {
  stroke-opacity: 0.4;
  d: path("m8 3l4 6l4-6Zm4 6v12");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.pwxcn3bnj {
  d: path("M8 3L5 5L3 15l4 1v5h10v-5l4-1l-2-10l-3-2M7 13v3m10-3v3");
}
</style><g class="nrj6p8qat"><path class="gr8h75bhi"/><path class="pwxcn3bnj"/></g>`,
		"fallback": "coolicons:jacket-duocolor-sharp",
	});
}

export default Component;
