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
		"content": `<style>.e2db0bclk {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M9.402 28v-8h2.62c1.48 0 2.68 1.203 2.68 2.687s-1.2 2.686-2.68 2.686h-2.62m6.9-.673a2 2 0 0 1 2-2m-2 0V28m7.342-1.01a2 2 0 0 1-3.738-.99v-1.3a2 2 0 1 1 4 0v.65h-4m5.726 2.203c.365.306.76.447 1.645.447h.449c.73 0 1.322-.593 1.322-1.325s-.592-1.325-1.322-1.325h-.898c-.73 0-1.322-.593-1.322-1.325s.592-1.325 1.322-1.325h.45c.884 0 1.279.14 1.644.447m1.726-.447h2.1m-1.05-1.65V27a1 1 0 0 0 1 1h.3m1.6-3.3a2 2 0 1 1 4 0V26a2 2 0 1 1-4 0z");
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
</style><rect class="j3s9ivbxi"/><path class="e2db0bclk"/>`,
		"fallback": "arcticons:presto-alt",
	});
}

export default Component;
