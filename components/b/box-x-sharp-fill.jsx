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

.iubi42bzt {
  d: path("M2 6.8477L12 12L22 6.8477M12 12L12 22L2 17.1523L2 6.8477L12 2L22 6.8477L22 13M15.7071 15.7071L22.2929 22.2929M22.2929 15.7071L15.7071 22.2929");
}

.vu_-bn-me {
  fill: currentColor;
  d: path("M22 6.8477L22 13L13 13L13 22L12 22L2 17.1523L2 6.8477L12 12Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path class="vu_-bn-me"/><path class="iubi42bzt"/></g>`,
		"fallback": "keyline-icons:box-x-sharp-fill",
	});
}

export default Component;
