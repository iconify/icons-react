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
		"content": `<style>.elud0g5nu {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("m22.565 11.459l-2.32-3.006l-7.205 20.042");
}

.f-p-1jpzk {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("m25.614 11.706l-1.62-2.805L13.04 28.495");
}

.gzkw0t-gu {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M35.735 9.013c-2.06 0-4.035.818-5.491 2.274L13.039 28.494L24.09 39.548l17.899-17.97c1.13-1.137 1.51-2.74 1.51-4.799a7.765 7.765 0 0 0-7.765-7.765");
}

.ssbobgvvn {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("m29.222 12.31l-1.424-3.52L13.04 28.494m5.797-16.127l-1.08-1.08A7.765 7.765 0 0 0 4.5 16.778c-.001 2.06.378 3.662 1.51 4.798l7.029 6.918");
}
</style><path class="gzkw0t-gu"/><path class="elud0g5nu"/><path class="f-p-1jpzk"/><path class="ssbobgvvn"/>`,
		"fallback": "arcticons:followmyhealth",
	});
}

export default Component;
