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
		"content": `<style>.pl1z_pbrx {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M26.662 5.636c5.072-.694 8.787 1.073 8.52 6.46s-4.467 9.308-9.988 11.013a9.2 9.2 0 0 1-4.111.297a2.03 2.03 0 0 1-1.026-.738a6.05 6.05 0 0 1 0-2.644q6.278.681 9.986-4.698q1.336-2.024.882-4.408c-.57-1.235-1.554-1.828-2.934-1.763c-2.782.462-5.037 1.835-6.757 4.112c-4.025 5.911-5.297 12.379-3.815 19.389c1.633 5.593 5.21 7.4 10.724 5.434a20 20 0 0 0 4.112-2.79q2.504 1.055 1.322 3.527c-4.574 4.01-9.618 4.74-15.125 2.204c-3.223-2.58-5.037-5.962-5.434-10.13c-.882-7.53.975-14.288 5.579-20.264c2.225-2.471 4.92-4.133 8.064-5z");
}
</style><path class="pl1z_pbrx"/>`,
		"fallback": "arcticons:calibre-web",
	});
}

export default Component;
