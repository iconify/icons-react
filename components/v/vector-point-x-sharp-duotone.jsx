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

.he91itbyo {
  fill: currentColor;
  d: path("M8 5L14 5C14.5523 5 15 5.4477 15 6L15 12C15 12.5523 14.5523 13 14 13L8 13C7.4477 13 7 12.5523 7 12L7 6C7 5.4477 7.4477 5 8 5Z");
  stroke: none;
}

.rlmuanbbl {
  d: path("M15.7071 14.7071L22.2929 21.2929M22.2929 14.7071L15.7071 21.2929");
}

.wsn2itbbl {
  stroke-opacity: 0.4;
  d: path("M2 18L2 17C2 13 4.5 9 8 9M14 9C18 9 22 7 22 3L22 2");
}
</style><g class="gp_8x1bzb"><path class="wsn2itbbl"/><path class="he91itbyo"/><path class="rlmuanbbl"/></g>`,
		"fallback": "keyline-icons:vector-point-x-sharp-duotone",
	});
}

export default Component;
