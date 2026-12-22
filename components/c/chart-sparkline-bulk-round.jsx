import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.cuyn6tgcc {
  fill: currentColor;
}

.dk1ei-b4r {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M15.293 3.293a3.83 3.83 0 1 1 5.416 5.416a3.83 3.83 0 0 1-5.416-5.416");
}

.x6_x0wzvw {
  d: path("m16.338 9.45l-3.25 5.851A3.18 3.18 0 0 1 8.4 16.3a1.86 1.86 0 0 0-1.263-.372a1.87 1.87 0 0 0-1.198.547l-2.232 2.232a1 1 0 0 1-.695.293H3a1.002 1.002 0 0 1-.707-1.707l2.232-2.232q.203-.204.434-.375l.004-.003a3.88 3.88 0 0 1 4.434-.126l.004.003q.101.066.199.14a1.18 1.18 0 0 0 1.349.048l.001-.001c.163-.105.297-.248.39-.418l3.459-6.227a3.83 3.83 0 1 1 1.539 1.348m.369-2.157l.002.002a1.828 1.828 0 1 0-.002-.002");
}
</style><g class="cuyn6tgcc"><path class="dk1ei-b4r"/><path class="x6_x0wzvw"/></g>`,
		"fallback": "coolicons:chart-sparkline-bulk-round",
	});
}

export default Component;
