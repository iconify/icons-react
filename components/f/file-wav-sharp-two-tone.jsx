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
		"content": `<style>.at0a3tbeb {
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
  d: path("M1.7402 15.1594L2.8965 22.25L4.3499 17.7L5.8031 22.25L6.9596 15.1594M10.4195 22.3536L12.0191 15.25L13.0186 15.25L14.618 22.3536M10.8446 20.466L14.193 20.466M18.0572 15.1288L20.1691 22.25L22.281 15.1288");
}

.cqtvjc9vb {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M14 1C14.2652 1 14.5196 1.1054 14.7071 1.2929L20.7071 7.2929C20.8946 7.4804 21 7.7348 21 8L21 12L3 12L3 2C3 1.4477 3.4477 1 4 1L14 1Z");
  stroke: none;
}

.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.zn02t1n3o {
  d: path("M4 12L4 2L14 2L20 8L20 12M14 2L14 8L20 8");
}
</style><g class="gp_8x1bzb"><path class="cqtvjc9vb"/><path class="zn02t1n3o"/><path class="at0a3tbeb"/></g>`,
		"fallback": "keyline-icons:file-wav-sharp-two-tone",
	});
}

export default Component;
