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
		"content": `<style>.ipvgqbcxm {
  d: path("m12 3l8 7v11H4V10zm5 4.375V3");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.rryj32btb {
  stroke-opacity: 0.4;
  d: path("M4 10h16M10 21v-5h4v5");
}
</style><g class="nrj6p8qat"><path class="rryj32btb"/><path class="ipvgqbcxm"/></g>`,
		"fallback": "coolicons:cabin-duocolor-sharp",
	});
}

export default Component;
