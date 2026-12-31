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
		"content": `<style>.axcf-wb4p {
  stroke-opacity: 0.4;
  d: path("m2 2l20 20");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.pla8wlbaa {
  d: path("M16.95 16.95a7 7 0 1 1-9.9-9.9M12 5a7 7 0 0 1 7 7m-7-9v2m0 14v2m-9-9h2m14 0h2");
}
</style><g class="nrj6p8qat"><path class="axcf-wb4p"/><path class="pla8wlbaa"/></g>`,
		"fallback": "coolicons:locate-off-duocolor-round",
	});
}

export default Component;
