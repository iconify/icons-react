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
		"content": `<style>.g2wj9jbhp {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M9.5 5.5h29c2.216 0 4 1.784 4 4v29c0 2.216-1.784 4-4 4h-29c-2.216 0-4-1.784-4-4v-29c0-2.216 1.784-4 4-4");
}

.p4cjy6lfi {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M11.91 11h24.18v10.8l-2.847-.042c-.244-.237.112-6.016-2.626-7.436c-.755-.39-1.931-.506-5.704-.506h-3.515v8.1c3.651.355 4.46-1.617 4.906-4.68h2.765v12.87h-2.86c.157-3.643-1.343-5.08-4.837-5.357l.053 4.174c.038 3.965.064 4.186.311 4.524c.373.495 1.011.567 4.105.716l-.009 2.833h-13.92v-2.834c2.086-.117 3.761.226 3.966-2.262c.117-1.924-.03-16.99-.117-17.3c-.818-1.107-2.575-.785-3.849-.794z");
}
</style><path class="p4cjy6lfi"/><path class="g2wj9jbhp"/>`,
		"fallback": "arcticons:fortran",
	});
}

export default Component;
