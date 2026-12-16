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
		"content": `<style>.f-5wm485e {
  cx: 24px;
  cy: 24px;
  r: 4px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.srksvjb1a {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M27.474 25.991c6.583 1.764 14.061 12.708 7.286 16.619c-2.116 1.222-4.132.896-5.85-.332m-8.364-20.286C13.964 20.23 6.485 9.284 13.26 5.373c2.116-1.222 4.132-.895 5.85.332m8.899 18.287c6.582-1.764 18.53 3.975 14.62 10.749c-1.223 2.117-3.131 2.842-5.232 2.638M20.01 23.993c-6.583 1.764-18.531-3.975-14.62-10.75c1.222-2.116 3.13-2.841 5.232-2.637m16.85 11.386c4.82-4.819 18.036-5.823 18.036 2c0 2.443-1.291 4.026-3.213 4.9m-21.75-2.9c-4.82 4.819-18.036 5.823-18.036-2c0-2.443 1.291-4.026 3.212-4.9m20.28 1.443c1.763-6.583 12.707-14.061 16.618-7.287c1.223 2.117.896 4.133-.331 5.85m-20.286 8.365c-1.764 6.582-12.708 14.06-16.62 7.286c-1.221-2.117-.895-4.133.333-5.85M24.002 20C22.238 13.418 27.976 1.47 34.75 5.38c2.116 1.222 2.842 3.131 2.637 5.232M24.002 27.999c1.764 6.582-3.975 18.531-10.749 14.62c-2.117-1.222-2.842-3.131-2.637-5.232m11.386-16.85C17.182 15.716 16.178 2.5 24 2.5c2.444 0 4.027 1.29 4.9 3.212M26 27.464c4.82 4.819 5.824 18.035-1.999 18.035c-2.444 0-4.026-1.29-4.9-3.212");
}
</style><path class="srksvjb1a"/><circle class="f-5wm485e"/>`,
		"fallback": "arcticons:make-it-mandala",
	});
}

export default Component;
