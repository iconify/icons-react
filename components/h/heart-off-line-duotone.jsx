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

.hntgybcog {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
}

.qy3nq7byw {
  d: path("M6.7793 3.3238C8.4249 3.1171 10.285 3.719 11.9999 5.5006C16.4997 0.825498 22 4.27419 22 9.13709C22 11.8983 20.7041 13.9272 19.0453 15.5897M4.3289 4.32889C2.926 5.38459 2 7.14179 2 9.13709C2 14 6.0194 16.5914 8.9617 18.9109C10 19.7294 11 20.5 12 20.5C13 20.5 14 19.7294 15.0383 18.9109C15.7263 18.3686 16.4731 17.8113 17.2137 17.2137");
  opacity: var(--svg-opacity--0-5, 0.5);
}
</style><g class="hntgybcog"><path class="qy3nq7byw"/><path class="ayo73pbzj"/></g>`,
		"fallback": "solar:heart-off-line-duotone",
	});
}

export default Component;
