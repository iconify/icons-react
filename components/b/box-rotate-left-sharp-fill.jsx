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

.k6_gfbcgq {
  d: path("M12 3L17.75 5.7569L17.75 12.1261L12 14.883L6.25 12.1261L6.25 5.7569ZM6.25 5.7569L12 8.6319L17.75 5.7569M12 8.6319L12 14.883M22.2736 16.5766C19.6969 19.3004 16.1441 20.8894 12.3961 20.9945C8.6482 21.0995 5.012 19.7119 2.2868 17.1367M7.1421 16.8579L2 16.8579L2 22");
}

.v1dz86bvy {
  fill: currentColor;
  d: path("M6.25 5.7569L12 8.6319L17.75 5.7569L17.75 12.1261L12 14.883L6.25 12.1261Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path class="v1dz86bvy"/><path class="k6_gfbcgq"/></g>`,
		"fallback": "keyline-icons:box-rotate-left-sharp-fill",
	});
}

export default Component;
