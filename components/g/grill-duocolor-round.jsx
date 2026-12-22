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
		"content": `<style>.ka6uhjbkg {
  d: path("M3 9h18M4 9a8.062 8.062 0 0 0 16 0M8 3v2m4-2v2m4-2v2");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.udm9egb-r {
  stroke-opacity: 0.4;
  d: path("m8 15l-2 6m10-6l2 6");
}
</style><g class="nrj6p8qat"><path class="udm9egb-r"/><path class="ka6uhjbkg"/></g>`,
		"fallback": "coolicons:grill-duocolor-round",
	});
}

export default Component;
