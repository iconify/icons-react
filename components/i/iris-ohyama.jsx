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
		"content": `<style>.aubm2oxge {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M23.312 31.75h3.213c2.332 0 3.629-2.698 2.172-4.519l-4.77-5.962c-1.457-1.82-.16-4.519 2.171-4.519h3.214");
}

.brcoh-ouw {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M5.5 14.75a9.25 9.25 0 0 1 15.79-6.54L24 10.919l2.71-2.71a9.25 9.25 0 0 1 13.94 12.092L24 42.501l-12-16l1.829-2.438c1.828-2.438 3.656-7.313-1.828-7.313H9.5v15m-4-15v15m13.812-15v15");
}
</style><path class="brcoh-ouw"/><path class="aubm2oxge"/>`,
		"fallback": "arcticons:iris-ohyama",
	});
}

export default Component;
