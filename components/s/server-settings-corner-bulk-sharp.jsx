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

.emiwsmg0a {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M3 3h18a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1h-1.186a1 1 0 0 1-.5-.134l-.784-.453a3.005 3.005 0 0 0-3.52.336a1 1 0 0 1-.663.251H3a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1m7.531 15.982V19q0 .381.096.751A1 1 0 0 1 9.658 21H3a1 1 0 0 1-1-1v-6a1 1 0 0 1 1-1h6.658a1 1 0 0 1 1 1c0 .164-.053.319-.082.479Z");
}

.wbuw8fb1m {
  d: path("M7 8a1 1 0 1 1 0-2a1 1 0 0 1 0 2m11 5.126c.707.182 1.344.55 1.854 1.071l.11-.063a1 1 0 0 1 1 1.732l-.109.063a4.04 4.04 0 0 1 0 2.142l.109.063a1 1 0 0 1-1 1.732l-.11-.063c-.511.52-1.147.89-1.854 1.071V21a1 1 0 0 1-2 0v-.126a3.97 3.97 0 0 1-1.854-1.071l-.11.063a1 1 0 0 1-1-1.732l.109-.063a4.04 4.04 0 0 1 0-2.142l-.109-.063a1 1 0 0 1 1-1.732l.11.063A4 4 0 0 1 16 13.126V13a1 1 0 0 1 2 0ZM16.999 15a2 2 0 0 0-1.748 1.028a2.01 2.01 0 0 0 .032 2A2 2 0 1 0 17.001 15ZM7 18a1 1 0 1 1 0-2a1 1 0 0 1 0 2");
}
</style><g class="cuyn6tgcc"><path class="emiwsmg0a"/><path class="wbuw8fb1m"/></g>`,
		"fallback": "coolicons:server-settings-corner-bulk-sharp",
	});
}

export default Component;
