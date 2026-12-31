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
		"content": `<style>.n28iewq-p {
  stroke-opacity: 0.4;
  d: path("M6 9V5h12v4M6 9h12");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.q_41mbcdo {
  d: path("m18 9l3 10h-7l-2-5l-2 5H3L6 9");
}
</style><g class="nrj6p8qat"><path class="n28iewq-p"/><path class="q_41mbcdo"/></g>`,
		"fallback": "coolicons:shorts-duocolor-sharp",
	});
}

export default Component;
