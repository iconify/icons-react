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
		"content": `<style>.b7_zhw7lv {
  d: path("M9.10749 2.6741C9.98409 2.2419 10.9649 2 12 2C15.7274 2 18.7491 5.1362 18.7491 9.005V9.7096C18.7491 10.5552 18.9903 11.3818 19.4422 12.0854L20.5496 13.8095C21.5612 15.3843 20.789 17.5249 19.0296 18.0229C14.4273 19.3257 9.57269 19.3257 4.97039 18.0229C3.21109 17.5249 2.43879 15.3843 3.45039 13.8095L4.55779 12.0854C5.00969 11.3818 5.25089 10.5552 5.25089 9.7096V9.005C5.25089 7.9306 5.48389 6.9127 5.90039 6.0028");
}

.dyk-tnbyb {
  d: path("M14.1998 8.60001L9.7998 13");
}

.ff9jy0bjs {
  d: path("M15.1982 20.8393C15.7807 20.3428 16.2326 19.7126 16.4997 19");
}

.hntgybcog {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
}

.vphvrhbjf {
  d: path("M7.5 19C8.155 20.7478 9.9225 22 12 22C12.2445 22 12.4847 21.9827 12.7192 21.9492");
}

.y4hpjubcq {
  d: path("M9.7998 8.60001L14.1998 13");
}
</style><g class="hntgybcog"><path class="b7_zhw7lv"/><path class="vphvrhbjf"/><path class="ff9jy0bjs"/><path class="y4hpjubcq"/><path class="dyk-tnbyb"/></g>`,
		"fallback": "solar:bell-x-broken",
	});
}

export default Component;
