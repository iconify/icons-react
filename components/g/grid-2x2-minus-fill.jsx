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
		"content": `<style>.bvpe1-nac {
  d: path("M16 20L22 20");
}

.gp62__ezi {
  fill: currentColor;
  fill-rule: evenodd;
  d: path("M5 2L17 2C19.2091 2 21 3.7909 21 6L21 10C21 11.6569 19.6569 13 18 13L12 13L12 19C12 20.6569 10.6569 22 9 22L5 22C2.7909 22 1 20.2091 1 18L1 6C1 3.7909 2.7909 2 5 2ZM5 4C3.8954 4 3 4.8954 3 6L3 11L10 11L10 4Z");
  stroke: none;
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="nrj6p8qat"><path clip-rule="evenodd" class="gp62__ezi"/><path class="bvpe1-nac"/></g>`,
		"fallback": "keyline-icons:grid-2x2-minus-fill",
	});
}

export default Component;
