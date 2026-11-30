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

.c8o5ide4q {
  d: path("M13 17H17");
}

.hnmaby_6z {
  d: path("M20.8284 20.8285C19.6569 22.0001 17.7712 22.0001 14 22.0001H10C6.2288 22.0001 4.3431 22.0001 3.1716 20.8285C2 19.657 2 17.7713 2 14.0001C2 10.2289 2 8.34317 3.1716 7.17167C3.8402 6.50307 4.7413 6.21597 6.0927 6.09277");
}

.hntgybcog {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
}

.hz6t12b6g {
  d: path("M9.45557 6.0001C9.63257 6 9.81387 6 9.99987 6H13.9999C17.7711 6 19.6568 6 20.8283 7.1716C21.4815 7.8247 21.7705 8.6999 21.8984 10");
}

.n9a1kpbcd {
  d: path("M22 14C22 15.8901 22 17.3066 21.8525 18.3969");
}

.nr_1kralt {
  d: path("M8.50977 5.0542L15 2");
}

.rvlvwcc2a {
  d: path("M9 17C9 17.8284 8.3284 18.5 7.5 18.5C6.6716 18.5 6 17.8284 6 17C6 16.1716 6.6716 15.5 7.5 15.5C8.3284 15.5 9 16.1716 9 17Z");
}

.sa-yrgb8w {
  d: path("M12.4556 9H17C18.1046 9 19 9.8954 19 11C19 12.1046 18.1046 13 17 13H16.4556");
}

.wt1_ocg9m {
  d: path("M13 13H7C5.8954 13 5 12.1046 5 11C5 9.8954 5.8954 9 7 9H8");
}
</style><g class="hntgybcog"><path class="sa-yrgb8w"/><path class="wt1_ocg9m"/><path class="rvlvwcc2a"/><path class="c8o5ide4q"/><path class="nr_1kralt"/><path class="n9a1kpbcd"/><path class="hnmaby_6z"/><path class="hz6t12b6g"/><path class="ayo73pbzj"/></g>`,
		"fallback": "solar:radio-off-broken",
	});
}

export default Component;
