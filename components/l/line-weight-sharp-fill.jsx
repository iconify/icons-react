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

.kw43udbqn {
  d: path("M2 4L22 4");
}

.pl21vdhof {
  fill: currentColor;
  d: path("M2 8L22 8L22 12L2 12L2 8ZM2 15L22 15L22 21L2 21L2 15Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path class="kw43udbqn"/><path class="pl21vdhof"/></g>`,
		"fallback": "keyline-icons:line-weight-sharp-fill",
	});
}

export default Component;
