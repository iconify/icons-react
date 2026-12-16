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
		"content": `<style>.digqvibnt {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M25.5 34a1.5 1.5 0 1 1-3 0a1.5 1.5 0 0 1 3 0");
}

.q4mcp5x4z {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M18.5 34a1.5 1.5 0 1 1-3 0a1.5 1.5 0 0 1 3 0M15 37.5a1.5 1.5 0 1 1-1.5-1.5a1.5 1.5 0 0 1 1.5 1.5m7 0a1.5 1.5 0 1 1-3 0a1.5 1.5 0 0 1 3 0M32.5 34a1.5 1.5 0 1 1-3 0a1.5 1.5 0 0 1 3 0M29 37.5a1.5 1.5 0 1 1-3 0a1.5 1.5 0 0 1 3 0m7 0a1.5 1.5 0 1 1-3 0a1.5 1.5 0 0 1 3 0");
}

.r5348fqtm {
  fill: currentColor;
  d: path("M24.75 20.75a.75.75 0 1 1-1.5 0a.75.75 0 0 1 1.5 0M22.5 18.5a.75.75 0 1 1-1.5 0a.75.75 0 0 1 1.5 0m3 0a.75.75 0 1 0 1.5 0a.75.75 0 0 0-1.5 0m-.75-2.25a.75.75 0 1 1-1.5 0a.75.75 0 0 1 1.5 0m3 0a.75.75 0 1 0 1.5 0a.75.75 0 0 0-1.5 0m-7.5 0a.75.75 0 1 1-1.5 0a.75.75 0 0 1 1.5 0M18 14a.75.75 0 1 1-1.5 0a.75.75 0 0 1 1.5 0m3 0a.75.75 0 1 0 1.5 0a.75.75 0 0 0-1.5 0m6 0a.75.75 0 1 1-1.5 0a.75.75 0 0 1 1.5 0m3 0a.75.75 0 1 0 1.5 0a.75.75 0 0 0-1.5 0m-14.25-2.25a.75.75 0 1 1-1.5 0a.75.75 0 0 1 1.5 0m3 0a.75.75 0 1 0 1.5 0a.75.75 0 0 0-1.5 0m6 0a.75.75 0 1 1-1.5 0a.75.75 0 0 1 1.5 0m3 0a.75.75 0 1 0 1.5 0a.75.75 0 0 0-1.5 0m4.5 0a.75.75 0 1 0 1.5 0a.75.75 0 0 0-1.5 0M13.5 9.5a.75.75 0 1 1-1.5 0a.75.75 0 0 1 1.5 0m3 0a.75.75 0 1 0 1.5 0a.75.75 0 0 0-1.5 0m6 0a.75.75 0 1 1-1.5 0a.75.75 0 0 1 1.5 0m3 0a.75.75 0 1 0 1.5 0a.75.75 0 0 0-1.5 0m6 0a.75.75 0 1 1-1.5 0a.75.75 0 0 1 1.5 0m3 0a.75.75 0 1 0 1.5 0a.75.75 0 0 0-1.5 0");
}

.s5_fhk15a {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M42.5 29v9.5c0 2.216-1.784 4-4 4h-29c-2.216 0-4-1.784-4-4m0-19.5V9.5c0-2.216 1.784-4 4-4h29c2.216 0 4 1.784 4 4m-37 29V29m37-19.5V19m0 10h-4m0 0l4-10m-37 0h4m0 0l-4 10m20-2a1.5 1.5 0 1 1-3 0a1.5 1.5 0 0 1 3 0M22 30.5a1.5 1.5 0 1 1-1.5-1.5a1.5 1.5 0 0 1 1.5 1.5m7 0a1.5 1.5 0 1 1-1.5-1.5a1.5 1.5 0 0 1 1.5 1.5");
}
</style><path class="q4mcp5x4z"/><path class="s5_fhk15a"/><path class="digqvibnt"/><path class="r5348fqtm"/>`,
		"fallback": "arcticons:openzfs",
	});
}

export default Component;
