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
		"content": `<style>.s6-n64bsb {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M23.87 8.449c-8.649 0-15.7 7.015-15.7 15.7s7.014 15.7 15.7 15.7s15.7-7.015 15.7-15.7s-7.048-15.7-15.7-15.7m1.921 9.161a4.58 4.58 0 1 1 9.16 0a4.58 4.58 0 1 1-9.16 0M33.26 6.399l-1.57-.737m-1.67-.609l-1.698-.448m-1.692-.352l-1.73-.16m-1.73 0l-1.763.128m-1.737.288l-1.699.448m-1.631.577l-1.602.737m-1.498.832l-1.442 1.025M10.45 9.249L9.2 10.466M8.08 11.81l-1.026 1.41m-.896 1.54l-.737 1.538m-.609 1.662l-.481 1.667m-.319 1.734l-.16 1.73M3.85 24.82l.129 1.73m.065 1.811l.672 1.65m.577 1.629l.736 1.603m.833 1.507l.992 1.442m1.154 1.338l1.042 1.085m1.52 1.286l1.408 1.025m1.392 1.104l1.682.562m1.638.578l1.697.481m1.693.32l1.73.16m1.77 0l1.73-.128m1.72-.293l1.697-.447m1.643-.573l1.601-.736m1.539-.834l1.44-.992m1.34-1.118l1.248-1.216M41.71 15.01l.736 1.603m.584 1.637l.388 1.428m.342 2.003l.128 1.73m-.028 1.759l-.16 1.73m-.29 1.701l-.481 1.698m-.579 1.661l-.77 1.57m-.89 1.5l-1.025 1.41");
}

.zwb1vbmbh {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M44.15 8.449c0-2.53-2.05-4.58-4.58-4.58s-4.612 2.018-4.612 4.58s2.05 4.58 4.612 4.58s4.58-2.05 4.58-4.58");
}
</style><path class="zwb1vbmbh"/><path class="s6-n64bsb"/>`,
		"fallback": "arcticons:lua",
	});
}

export default Component;
