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
		"content": `<style>.f9x8h2bvs {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M9 7L13 7C14.1046 7 15 7.8954 15 9L15 13C15 14.1046 14.1046 15 13 15L9 15C7.8954 15 7 14.1046 7 13L7 9C7 7.8954 7.8954 7 9 7Z");
  stroke: none;
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.pokhfch6f {
  d: path("M9 8L13 8C13.5523 8 14 8.4477 14 9L14 13C14 13.5523 13.5523 14 13 14L9 14C8.4477 14 8 13.5523 8 13L8 9C8 8.4477 8.4477 8 9 8ZM2 19C2 15 4.5 11 8 11M14 11C18 11 22 9 22 5M16 19L22 19");
}
</style><g class="nrj6p8qat"><path class="f9x8h2bvs"/><path class="pokhfch6f"/></g>`,
		"fallback": "keyline-icons:vector-point-minus-two-tone",
	});
}

export default Component;
