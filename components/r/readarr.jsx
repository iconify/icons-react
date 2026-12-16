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
		"content": `<style>.ar3k3qbvd {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M10.64 17.5C17.82 16.999 24 20.501 24 20.501S30.181 17 37.36 17.5M24 17.5v22m-6.76-24.8a11.5 11.5 0 0 1 13.52 0");
}

.doczjnudc {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M10.64 14.5C17.82 13.999 24 17.501 24 17.501S30.181 14 37.36 14.5v19c-4.361-1.501-11.36 6-13.36 6s-9-7.001-13.36-5.5z");
}

.jjn39ubug {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M41.5 24c0 9.665-7.835 17.5-17.5 17.5S6.5 33.665 6.5 24S14.335 6.5 24 6.5S41.5 14.335 41.5 24");
}

.xm9uzjeuh {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M45.5 24c0 11.874-9.626 21.5-21.5 21.5S2.5 35.874 2.5 24S12.126 2.5 24 2.5S45.5 12.126 45.5 24");
}
</style><path class="xm9uzjeuh"/><path class="jjn39ubug"/><path class="doczjnudc"/><path class="ar3k3qbvd"/>`,
		"fallback": "arcticons:readarr",
	});
}

export default Component;
