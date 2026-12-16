import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":48,"height":48};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.ea0je9j0a {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M28.75 40.75c3-1.5 4.25-3.75 5-7.25C30.25 35 25.491 36.203 21 35c1.553 3.623 6.12 5.75 7.75 5.75");
}

.p1kdtmukr {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M24.31 19.883C18.947 9.751 12.656 11.98 12.5 11.5m16.5 31c5.25-1.387 6.5-6.172 6.5-15.5c0-4.698-5.694-7.758-11-7s-8.402 5.632-7.5 9c2.835 11.341 8 13.005 12 13.5");
}

.z6nvvdb-k {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M24.31 19.883C22.387 13.152 19.972 9.889 16 5.5m8.31 14.383c.492-5.83-.13-8.73-2.262-13.394");
}
</style><path class="z6nvvdb-k"/><path class="p1kdtmukr"/><path class="ea0je9j0a"/>`,
		"fallback": "arcticons:radicale",
	});
}

export default Component;
