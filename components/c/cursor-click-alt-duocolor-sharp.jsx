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
		"content": `<style>.d_5ke6biu {
  d: path("m11 11l9 3l-2 1l3 3l-3 3l-3-3l-1 2z");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.p8mqwqb3u {
  stroke-opacity: 0.4;
  d: path("M6 11H3m8-5V3M7 7L5 5m10 2l2-2M7 15l-2 2");
}
</style><g class="nrj6p8qat"><path class="p8mqwqb3u"/><path class="d_5ke6biu"/></g>`,
		"fallback": "coolicons:cursor-click-alt-duocolor-sharp",
	});
}

export default Component;
