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
		"content": `<style>.a5dn_x15j {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M22.7 12.485a2.005 2.005 0 0 1-2.25.951a2.005 2.005 0 0 1-1.48-1.95a2.04 2.04 0 0 1 1.49-1.96a1.98 1.98 0 0 1 2.25.936m-.01.023l.25-1m-.25 1l-.991.283");
}

.c40_hib5c {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M29.8 34.985c5.5-3 5.81-3.9 8.81-3.4m-2.31-11.6c0 2-1 3.5-3.5 3.5h-26c-1.5 0-2.95 1.47-1.5 4c6 10.4 9.5 14.9 22.5 11.5");
}

.cknzmdbxh {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M16.3 30.985c2.5 3.5 5.5 2 5.5 2m-6-6a1 1 0 1 1-2 0a1 1 0 0 1 2 0m-3-11.5h8v8h-8zm8 0h8v8h-8zm-4-8.02h8v8h-8zm0 10.22v3.5m0 0l1.5-1.5m-1.5 1.5l-1.5-1.5m9.5 1.5l1.75-3.5m-1.75 3.5l-1.75-1.5");
}

.gfhq10gye {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M40.3 19.985c2 7.25-1.5 14.2-8.5 17m6.5-18.5c0-2-2-2.5-5-2.5c0 1.5 1 4 3 4m2-1.5c0-2 2-2.5 5-2.5c0 1.5-1 4-3 4");
}

.li_7mlblm {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("m21.8 32.985l7 7c1.8 1.8 4.75-1.25 3-3l-2-2");
}

.ok47chbmu {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M9.05 28.985c2.75 7.5 9.5 10.2 17.2 8.5");
}

.zamxy20ze {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M11.5 28.985c3.25 6.5 7.5 7.5 12.7 6.5");
}
</style><path class="li_7mlblm"/><path class="gfhq10gye"/><path class="c40_hib5c"/><path class="ok47chbmu"/><path class="zamxy20ze"/><path class="cknzmdbxh"/><path class="a5dn_x15j"/>`,
		"fallback": "arcticons:dockcheck",
	});
}

export default Component;
