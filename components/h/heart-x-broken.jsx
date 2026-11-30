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
		"content": `<style>.gef07mpsn {
  d: path("M6.524 17C7.3495 17.6794 8.1924 18.3044 8.9617 18.9109C10 19.7294 11 20.5 12 20.5C13 20.5 14 19.7294 15.0383 18.9109C17.9806 16.5914 22 14 22 9.13709C22 4.27419 16.4998 0.825485 12 5.50059C7.5002 0.825485 2 4.27419 2 9.13709C2 10.639 2.3834 11.9242 3 13.0516");
}

.hntgybcog {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
}

.iawxnno5f {
  d: path("M14.1998 9.20001L9.7998 13.6");
}

.zxgbihbcl {
  d: path("M9.7998 9.20001L14.1998 13.6");
}
</style><g class="hntgybcog"><path class="gef07mpsn"/><path class="zxgbihbcl"/><path class="iawxnno5f"/></g>`,
		"fallback": "solar:heart-x-broken",
	});
}

export default Component;
