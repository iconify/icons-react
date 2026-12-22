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
		"content": `<style>.afwmasb3d {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("m20 10l-7.553 3.776a1 1 0 0 1-.894 0L4 10l7.553-3.776a1 1 0 0 1 .894 0zM8 12v4c0 1.105 1.79 2 4 2s4-.895 4-2v-4m4-2v5");
}

.ft5dv1b6b {
  fill: none;
}

.ryo1whb0c {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M16 12v4c0 1.105-1.791 2-4 2s-4-.895-4-2v-4l-4-2l7.553-3.776a1 1 0 0 1 .894 0L20 10Zm-4 2l.447-.224a1 1 0 0 1-.894 0Z");
}
</style><g class="ft5dv1b6b"><path class="ryo1whb0c"/><path class="afwmasb3d"/></g>`,
		"fallback": "coolicons:graduation-cap-duotone",
	});
}

export default Component;
