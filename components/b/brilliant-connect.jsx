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
		"content": `<style>.dyrpu29fk {
  cx: 32.222px;
  cy: 10.143px;
  r: 4.643px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.syzu0whtg {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M35.806 7.186a3.937 3.937 0 1 1-1.484 7.096M11.994 28.494q-1.372 4.664-5.814 7.086q5.45 1.716 10.396.656c6.231 6.377 15.805 8.183 21.384 4.034c5.578-4.15 5.049-12.682-1.182-19.058c-6.231-6.377-15.805-8.182-21.383-4.033c-3.358 2.497-4.632 6.737-3.401 11.315");
}

.vihe9hbef {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M19.443 21.216c1.514-1.574 3.22-1.14 4.633.222c.939.909.96 1.838.05 2.776l-1.06 1.1c-1.059 1.1-.332 3.473 1.707 5.441c2.039 1.969 4.441 2.625 5.501 1.525l1.06-1.1c.908-.94 1.837-.96 2.776-.051c1.413 1.362 1.908 3.058.394 4.623c-2.877 2.978-7.995 1.373-12.073-2.564s-5.865-8.994-2.988-11.971Z");
}
</style><circle class="dyrpu29fk"/><path class="syzu0whtg"/><path class="vihe9hbef"/>`,
		"fallback": "arcticons:brilliant-connect",
	});
}

export default Component;
