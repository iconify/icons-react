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
		"content": `<style>.arwgmv2zc {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("m12.944 39.5l20.556-2l5.36-17.699L26 8.5L7.5 19.181L8.657 23.5L4.5 26l4.943.431z");
}

.az_p5dbly {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M19.5 29.25H27v-7.5h-7.5m20.52-4.26l3.48-.932m-4.98-1.417l2.32-2.32");
}

.ku7bkpb-v {
  width: 17px;
  height: 17px;
  x: 14.75px;
  y: 17px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  rx: 1.5px;
  ry: 1.5px;
}
</style><rect class="ku7bkpb-v"/><path class="arwgmv2zc"/><path class="az_p5dbly"/>`,
		"fallback": "arcticons:comilp",
	});
}

export default Component;
