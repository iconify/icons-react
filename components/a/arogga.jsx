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
		"content": `<style>.cpk0fnbgt {
  cx: 24px;
  cy: 24px;
  r: 21.5px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.dypfy914p {
  cx: 32.568px;
  cy: 23.496px;
  r: 2.461px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.f6h74jbxv {
  cx: 19.169px;
  cy: 23.496px;
  r: 2.917px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.ghgg5ubxj {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M35.029 21.035v6.654q0 1.732-1.823 1.732h-1.368");
}

.h84hktnng {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M41.5 21.035v4.922");
}

.l-m60sb2y {
  cx: 26.096px;
  cy: 23.496px;
  r: 2.461px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.lvn29dbxc {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M19.17 22.038v2.917m-1.46-1.459h2.918");
}

.nriakvgyl {
  cx: 39.039px;
  cy: 23.496px;
  r: 2.461px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.ortcdgaft {
  cx: 8.961px;
  cy: 23.496px;
  r: 2.461px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.rla2nbcnk {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M11.422 21.035v4.922m1.549-4.922v4.922m0-2.46q.182-2.462 2.279-2.462");
}

.t37cr-npr {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M28.557 21.035v6.654q0 1.732-1.823 1.732h-1.367");
}
</style><circle class="ortcdgaft"/><path class="rla2nbcnk"/><circle class="f6h74jbxv"/><path class="lvn29dbxc"/><circle class="l-m60sb2y"/><path class="t37cr-npr"/><circle class="dypfy914p"/><path class="ghgg5ubxj"/><circle class="nriakvgyl"/><path class="h84hktnng"/><circle class="cpk0fnbgt"/>`,
		"fallback": "arcticons:arogga",
	});
}

export default Component;
