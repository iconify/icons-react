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
		"content": `<style>.c5-413bvk {
  d: path("M8 2L8 16L22 16M4.7071 5.2929L8 2L11.2929 5.2929M18.7071 12.7071L22 16L18.7071 19.2929");
}

.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.nwsw1068m {
  stroke-opacity: 0.4;
  d: path("M8 16L2 22M2 17L2 22L7 22");
}
</style><g class="gp_8x1bzb"><path class="nwsw1068m"/><path class="c5-413bvk"/></g>`,
		"fallback": "keyline-icons:axis-3d-sharp-two-tone",
	});
}

export default Component;
