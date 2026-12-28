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
		"content": `<style>.d-a_qsb5c {
  fill: currentColor;
  d: path("M13.5 12C13.5 12.8284 12.8284 13.5 12 13.5C11.1716 13.5 10.5 12.8284 10.5 12C10.5 11.1716 11.1716 10.5 12 10.5C12.8284 10.5 13.5 11.1716 13.5 12Z");
  stroke: none;
}

.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.jxmse80wy {
  d: path("M12 2L22 6.8477L22 17.1523L12 22L2 17.1523L2 6.8477L12 2ZM8.8887 10.397L2 6.8477M15.1113 10.397L22 6.8477M12 15.5L12 22");
}
</style><g class="gp_8x1bzb"><path class="jxmse80wy"/><path class="d-a_qsb5c"/></g>`,
		"fallback": "keyline-icons:box-vertex-sharp",
	});
}

export default Component;
