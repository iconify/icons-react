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
		"content": `<style>.j3s9ivbxi {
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

.jpjj5kb1s {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M32.614 30.086v6.5m-20.164-6.5v4.875a1.625 1.625 0 1 1-3.25 0v-.54m10.995 2.165v-6.5h2.128c1.203 0 2.178.977 2.178 2.183s-.975 2.183-2.178 2.183h-2.128m2.128 0l2.128 2.132m10.043.002v-6.5l4.306 6.5v-6.5m-12.517 6.407v-6.314h1.524c1.636 0 2.962 1.237 2.962 2.762v.79c0 1.525-1.326 2.762-2.962 2.762zm-8.696-2.06h-2.88m-.713 2.153l2.153-6.5l2.153 6.5m1.317-18.178v-5.98l3.962 5.98v-5.98m1.604 5.98v-5.98l3.962 5.98v-5.98m6.011 5.325c.367.477.827.655 1.467.655h.885c.824 0 1.492-.668 1.492-1.492v-.006c0-.824-.668-1.492-1.492-1.492h-.977a1.493 1.493 0 0 1-1.493-1.494c0-.826.67-1.496 1.497-1.496h.88c.64 0 1.1.178 1.467.655m-25.92 3.32v.024a1.981 1.981 0 1 1-3.962 0v-2.018a1.981 1.981 0 0 1 3.962 0v.024m17.787.985h1.95m1.04 2.99h-2.99v-5.98h2.99m-16.34 3.999H14.75m-.656 1.981l1.981-5.98l1.98 5.98M5.5 25.84c5.84-1.85 12.05-2.85 18.5-2.85s12.66 1 18.5 2.85");
}
</style><rect class="j3s9ivbxi"/><path class="jpjj5kb1s"/>`,
		"fallback": "arcticons:cannes-jardin",
	});
}

export default Component;
