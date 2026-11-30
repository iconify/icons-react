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

.i7swifbrk {
  d: path("M4.3289 4.32889C2.926 5.38459 2 7.14179 2 9.13709C2 10.639 2.3834 11.9242 3 13.0516");
}

.s4frd943f {
  d: path("M19.0452 15.5897C20.704 13.9272 21.9999 11.8983 21.9999 9.1371C21.9999 4.2742 16.4997 0.825498 11.9999 5.5006C10.285 3.719 8.4249 3.1171 6.7793 3.3238");
}

.wi2ttwbru {
  d: path("M6.52441 17C7.34991 17.6794 8.19281 18.3044 8.96211 18.9109C10.0004 19.7294 11.0004 20.5 12.0004 20.5C13.0004 20.5 14.0004 19.7294 15.0387 18.9109C15.7267 18.3686 16.4735 17.8113 17.2141 17.2137");
}
</style><g class="hntgybcog"><path class="wi2ttwbru"/><path class="s4frd943f"/><path class="i7swifbrk"/><path class="ayo73pbzj"/></g>`,
		"fallback": "solar:heart-off-broken",
	});
}

export default Component;
