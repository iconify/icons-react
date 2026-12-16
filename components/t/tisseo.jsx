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

.f11hmrbwd {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("m6.22 22.49l20.01-1.4m-14.91-1.32c.11 4.61.38 7.63 1.02 9.06c.68 1.21 2-.11 2.94-3.13m0 0c-.07 1.7 0 2.83.38 3.77c.76.57 2.27-.94 4.53-4.9c1.51 2.45 1.51 4.71-.38 4.9c-.75.04-1.13-.26-1.32-.56");
}

.jaj84d_fl {
  cx: 15.36px;
  cy: 24px;
  r: 0.75px;
  fill: currentColor;
}

.poah98bdy {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M33.25 25.36c-.68 1.36-.61 3.7 1.39 4.07c1.93.23 3.55-1.62 3.29-3.51c-.15-1.05-.68-1.69-1.36-1.73c-.94-.34-3.32-.34-3.55.72c-.15 1.2 2.12 1.35 3.7-.72c1.7-1.7 3.93-3.96 4.61-6.04");
}

.wf5yq0i1x {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M23.96 29.47c1.89 0 4.16-2.07 5.29-3.96c.75-1.51-1.13-1.7-1.7 0c-.57 1.89.19 3.96 1.7 3.96c1.13 0 3.02-1.7 4-4.11m-3.7-3.17l2.83-3.96");
}

.yfndwbd5z {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M19.81 29.47c1.51 0 3.02-2.45 4.53-5.09c1.51 2.64 1.51 5.09-.38 5.09c-.56 0-.94-.19-1.13-.49");
}
</style><circle class="cpk0fnbgt"/><circle class="jaj84d_fl"/><path class="f11hmrbwd"/><path class="yfndwbd5z"/><path class="wf5yq0i1x"/><path class="poah98bdy"/>`,
		"fallback": "arcticons:tisseo",
	});
}

export default Component;
