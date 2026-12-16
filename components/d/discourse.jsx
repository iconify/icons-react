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
		"content": `<style>.a9l0lf6_l {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("m17.82 34.01l-7.819 3.992l4.265-7.02");
}

.nz9mgvr9l {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M11.27 27.9a12.5 12.5 0 0 1 19.76-14.624A12.5 12.5 0 0 1 17.827 34.01M11.27 27.9L10.004 38l9.825-1.362");
}

.smm-60hyb {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M14.27 30.98a12.5 12.5 0 0 1 4.021-15.69a12.5 12.5 0 1 1 1.535 21.343");
}

.x-hiosz8t {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M24 44.5c11.32 0 20.5-9.178 20.5-20.5S35.322 3.5 24 3.5S3.5 12.678 3.5 24v20.5z");
}
</style><path class="smm-60hyb"/><path class="nz9mgvr9l"/><path class="a9l0lf6_l"/><path class="x-hiosz8t"/>`,
		"fallback": "arcticons:discourse",
	});
}

export default Component;
