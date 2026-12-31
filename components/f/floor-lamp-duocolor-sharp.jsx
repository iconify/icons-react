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
		"content": `<style>.niz94qbmg {
  d: path("M9 3h6l3 7H6z");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.s0ona50wp {
  stroke-opacity: 0.4;
  d: path("M12 10v11m-4 0h8");
}
</style><g class="nrj6p8qat"><path class="s0ona50wp"/><path class="niz94qbmg"/></g>`,
		"fallback": "coolicons:floor-lamp-duocolor-sharp",
	});
}

export default Component;
