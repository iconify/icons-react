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
		"content": `<style>.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.hq8dqbcuz {
  d: path("M12 2L12 14M7.7071 9.7071L12 14L16.2929 9.7071M13.7071 18.7071L16 21L20.2929 16.7071");
}

.hs86r0bmi {
  stroke-opacity: 0.4;
  d: path("M4 17L4 21L11 21");
}
</style><g class="gp_8x1bzb"><path class="hs86r0bmi"/><path class="hq8dqbcuz"/></g>`,
		"fallback": "keyline-icons:download-check-sharp-duotone",
	});
}

export default Component;
