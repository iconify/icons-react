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
		"content": `<style>.ayo73pbzj {
  d: path("M2 2L22 22");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.qa5kvepyx {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M10 10L3.0549 10C3.2582 8.1614 4.0152 6.4898 5.1556 5.1556ZM16 16L3 16C1.8954 16 1 15.1046 1 14C1 12.8954 1.8954 12 3 12L12 12ZM20.2842 20.2842C19.5615 21.3213 18.36 22 17 22L7 22C4.7908 22 3 20.2092 3 18L18 18ZM12 2C16.6326 2 20.4476 5.5 20.9451 10L14.2426 10L8.4642 4.2216C8.2241 3.9815 8.1223 3.636 8.1937 3.3041C8.2651 2.9722 8.5001 2.6992 8.8176 2.5788C9.807 2.2047 10.8796 2 12 2ZM16.2426 12L21 12C22.1046 12 23 12.8954 23 14C23 15.1046 22.1046 16 21 16L20.2426 16Z");
  stroke: none;
}
</style><g class="nrj6p8qat"><path class="qa5kvepyx"/><path class="ayo73pbzj"/></g>`,
		"fallback": "keyline-icons:hamburger-off-duotone",
	});
}

export default Component;
