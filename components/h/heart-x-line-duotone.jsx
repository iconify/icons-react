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
		"content": `<style>.hntgybcog {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
}

.iawxnno5f {
  d: path("M14.1998 9.20001L9.7998 13.6");
}

.wo4u13bob {
  d: path("M8.9617 18.9108C6.0194 16.5913 2 14 2 9.13699C2 4.2741 7.5002 0.825395 12 5.50059C16.4998 0.825395 22 4.2741 22 9.13699C22 14 17.9806 16.5913 15.0383 18.9108C14 19.7293 13 20.4999 12 20.4999C11 20.4999 10 19.7293 8.9617 18.9108Z");
  opacity: var(--svg-opacity--0-5, 0.5);
}

.zxgbihbcl {
  d: path("M9.7998 9.20001L14.1998 13.6");
}
</style><g class="hntgybcog"><path class="wo4u13bob"/><path class="zxgbihbcl"/><path class="iawxnno5f"/></g>`,
		"fallback": "solar:heart-x-line-duotone",
	});
}

export default Component;
