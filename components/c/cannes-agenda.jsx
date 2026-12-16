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

.x0z051b9x {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M19.249 33.382h2.089m1.115 3.204h-3.204v-6.408h3.204M17.396 32.3a2.123 2.123 0 0 0-4.245 0v2.163a2.123 2.123 0 1 0 4.245 0h-2.123m9.085 2.031v-6.408l4.245 6.408v-6.408m1.904 6.316v-6.224h1.502c1.613 0 2.92 1.219 2.92 2.723v.778c0 1.504-1.307 2.723-2.92 2.723zm-19.459-2.031H8.209m-.703 2.123l2.123-6.408l2.122 6.408m28.04-2.123h-2.839m-.703 2.123l2.122-6.408l2.123 6.408M5.5 25.84c5.84-1.85 12.05-2.85 18.5-2.85s12.66 1 18.5 2.85m-22.883-7.432v-5.98l3.962 5.98v-5.98m1.604 5.98v-5.98l3.962 5.98v-5.98m6.011 5.325c.367.477.827.655 1.467.655h.885c.824 0 1.492-.668 1.492-1.492v-.006c0-.824-.668-1.492-1.492-1.492h-.977a1.493 1.493 0 0 1-1.493-1.494c0-.826.67-1.496 1.497-1.496h.88c.64 0 1.1.178 1.467.655m-25.92 3.32v.024a1.981 1.981 0 1 1-3.962 0v-2.018a1.981 1.981 0 0 1 3.962 0v.024m17.787.985h1.95m1.04 2.99h-2.99v-5.98h2.99m-16.34 3.999H14.75m-.656 1.981l1.981-5.98l1.98 5.98");
}
</style><rect class="j3s9ivbxi"/><path class="x0z051b9x"/>`,
		"fallback": "arcticons:cannes-agenda",
	});
}

export default Component;
