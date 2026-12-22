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
		"content": `<style>.ihl0hys6t {
  d: path("M10.49 20H3V4h7l2 2h9v5.837");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.z6mu33b_w {
  stroke-opacity: 0.4;
  d: path("m18 15.3l.9 1.8l2.1.3l-1.5 1.5l.3 1.8l-1.8-.9l-1.8.9l.3-1.8l-1.5-1.5l2.1-.3Z");
}
</style><g class="nrj6p8qat"><path class="z6mu33b_w"/><path class="ihl0hys6t"/></g>`,
		"fallback": "coolicons:folder-star-corner-duocolor-sharp",
	});
}

export default Component;
