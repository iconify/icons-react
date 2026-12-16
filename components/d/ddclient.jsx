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
		"content": `<style>.awfln6bxu {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M24 37.33C13.052 33.559 7.057 21.794 10.44 10.72");
}

.grc4r7bsx {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M35.43 5.927a21.5 21.5 0 0 1-3.226 26.28a21.5 21.5 0 0 1-26.28 3.226");
}

.gvylu0szk {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M5.927 12.57a21.5 21.5 0 0 1 18.25-1.838a21.5 21.5 0 0 1 13.03 12.91");
}

.xm9uzjeuh {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M45.5 24c0 11.874-9.626 21.5-21.5 21.5S2.5 35.874 2.5 24S12.126 2.5 24 2.5S45.5 12.126 45.5 24");
}
</style><path class="xm9uzjeuh"/><path class="awfln6bxu"/><path class="gvylu0szk"/><path class="grc4r7bsx"/>`,
		"fallback": "arcticons:ddclient",
	});
}

export default Component;
