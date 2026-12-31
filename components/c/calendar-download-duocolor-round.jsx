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
		"content": `<style>.f91b9b8aq {
  stroke-opacity: 0.4;
  d: path("m9 15l3 3l3-3m-3 3v-6");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.woc5lccts {
  d: path("M4 9a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v8a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4Zm4-6v2m8-2v2M4 9h16");
}
</style><g class="nrj6p8qat"><path class="f91b9b8aq"/><path class="woc5lccts"/></g>`,
		"fallback": "coolicons:calendar-download-duocolor-round",
	});
}

export default Component;
