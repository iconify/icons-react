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
		"content": `<style>.brhos9bvw {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M15.143 29.42v5.79a1.822 1.822 0 0 0 3.644 0v-5.79m-.374-6.962v-4.74a2.873 2.873 0 0 1 2.873-2.872");
}

.j3s9ivbxi {
  width: 37px;
  height: 37px;
  x: 5.5px;
  y: 5.5px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  rx: 4px;
  ry: 4px;
}

.mq2p1-boz {
  cx: 36.071px;
  cy: 22.075px;
  r: 0.75px;
  fill: currentColor;
}

.wxz8nx5bb {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M36.071 29.42v7.612m-5.619-26.064v11.49m2.996 3.084v11.49m0-26.064v11.49m-6.32-.919a1.822 1.822 0 0 1-3.405-.903v-3.968a1.822 1.822 0 0 1 3.644 0v1.984h-3.644m-12.544 18.38v-9.48c0-1.11.9-2.01 2.01-2.01m-2.01 3.878h1.508m-1.188-12.752a1.822 1.822 0 0 1 3.644 0v3.968a1.822 1.822 0 0 1-3.644 0zm9.787 18.802c0 .862.7 1.562 1.563 1.562h.72c.752 0 1.361-.61 1.361-1.363a1.36 1.36 0 0 0-.398-.964l-2.848-2.958a1.362 1.362 0 0 1 .962-2.327h.721c.864 0 1.563.7 1.563 1.563m2.437 4.487c0 .862.7 1.562 1.563 1.562h.721c.751 0 1.36-.61 1.36-1.363a1.36 1.36 0 0 0-.398-.964l-2.847-2.958a1.362 1.362 0 0 1 .962-2.327h.72c.864 0 1.563.7 1.563 1.563");
}
</style><rect class="j3s9ivbxi"/><path class="brhos9bvw"/><circle class="mq2p1-boz"/><path class="wxz8nx5bb"/>`,
		"fallback": "arcticons:orell-fussli",
	});
}

export default Component;
