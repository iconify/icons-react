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
		"content": `<style>.q88uxkgkt {
  fill: none;
  stroke: currentColor;
  stroke-dashoffset: 3;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M10.239 24.571c4.441 1.127 8.816 3.11 11.266 6.482M2.771 23.372c1.258.099 2.621.255 4.028.487m16.396 7.227c2.1.24 3.981.974 3.953 1.968c-1.154 2.224-9.536 2.813-9.55-.062c-.006-.931.857-1.5 2.067-1.779m14.31-15.049c1.022-1.214 4.603-4.242 7.495-2.658c1.696.93 2.59 2.464 2.602 4.427c.008 1.19-1.193 2.535-2.111 2.814m.403 1.603c2.715.514 3.345.642 3.078 2.443c-1.904 1.12-7.95.644-11.448-.733c2.723-.11 6.148-.87 8.37-1.71m.928 3.17c1.561 2.544-1.145 5.033-2.662 5.588c-2.623.96-4.738-.427-6.498-2.15");
}

.qpap0st9x {
  fill: none;
  stroke: currentColor;
  stroke-dashoffset: 3;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("m43.525 22.579l.035-.05c-3.328-3.274-4.579-4.343-11.17-6.859c-9.478-3.618-29.544-2.608-29.884 5.926c-.295 7.395 10.591 9.921 18.91 9.59c10.114-.402 16.064-3.44 19.205-5.804");
}

.qu4sh9bnb {
  fill: none;
  stroke: currentColor;
  stroke-dashoffset: 3;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M10.36 23.49a2.198 1.788 76.428 0 1-1.571 2.243a2.198 1.788 76.428 0 1-2.025-2.11a2.198 1.788 76.428 0 1 1.572-2.242a2.198 1.788 76.428 0 1 2.025 2.11");
}
</style><path class="qpap0st9x"/><path class="qu4sh9bnb"/><path class="q88uxkgkt"/>`,
		"fallback": "arcticons:tongcheng-travel",
	});
}

export default Component;
