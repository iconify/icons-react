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
		"content": `<style>.hds81ijtg {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M41.566 21.501v.967c0 .66-.53 1.192-1.19 1.192H7.624c-.659 0-1.19-.532-1.19-1.192V21.46m10.704-8.334c1.397-1.377 4.02-2.229 6.862-2.229s5.465.852 6.862 2.23M19.946 15.52c1.063-.853 2.526-1.334 4.054-1.334s2.99.481 4.054 1.334");
}

.iq25mh1tc {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M4.5 23.529c0-1.251 1.492-2.258 3.346-2.258h32.308c1.854 0 3.346 1.007 3.346 2.258v9.4a4.16 4.16 0 0 1-4.146 4.174H8.663A4.16 4.16 0 0 1 4.5 32.946zm2.83 11.092h33.34m-1.032-2.571h2.03m-21.776-.76l8.216.028");
}

.wz76f439a {
  fill: currentColor;
  d: path("M24.75 18.093a.75.75 0 1 1-1.5 0a.75.75 0 0 1 1.5 0");
}
</style><path class="wz76f439a"/><path class="iq25mh1tc"/><path class="hds81ijtg"/>`,
		"fallback": "arcticons:acfreedom",
	});
}

export default Component;
