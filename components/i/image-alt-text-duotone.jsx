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
		"content": `<style>.m_rgbh60d {
  d: path("M3 21L13 21M17 21L21 21");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.obl-yqb8e {
  fill: currentColor;
  d: path("M16 6.5C16.8284 6.5 17.5 7.1716 17.5 8C17.5 8.8284 16.8284 9.5 16 9.5C15.1716 9.5 14.5 8.8284 14.5 8C14.5 7.1716 15.1716 6.5 16 6.5ZM4 14L7.9393 10.0607C8.5251 9.4749 9.4749 9.4749 10.0607 10.0607L16 16L6 16C4.8954 16 4 15.1046 4 14Z");
  stroke: none;
}

.pvxk9xbsd {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M2 6C2 3.7909 3.7909 2 6 2L18 2C20.2091 2 22 3.7909 22 6L22 14C22 16.2091 20.2091 18 18 18L6 18C3.7909 18 2 16.2091 2 14L2 6Z");
  stroke: none;
}
</style><g class="nrj6p8qat"><path class="pvxk9xbsd"/><path class="obl-yqb8e"/><path class="m_rgbh60d"/></g>`,
		"fallback": "keyline-icons:image-alt-text-duotone",
	});
}

export default Component;
