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
		"content": `<style>.xy8od-bor {
  fill: currentColor;
  d: path("M9.236 3.832a3 3 0 1 1 5.527 2.338a3 3 0 0 1-5.527-2.338M16 13h-3v2h4a3 3 0 0 1 3 3v.267a2.001 2.001 0 1 1-2 0V18a1 1 0 0 0-1-1h-4v1.267a2.001 2.001 0 1 1-2 0V17H7a1 1 0 0 0-1 1v.267a2.001 2.001 0 1 1-2 0V18a3 3 0 0 1 3-3h4v-2H8a1 1 0 0 1-1-1c0-1.078.822-1.857 1.724-2.309C9.725 9.191 10.889 9 12 9c1.478 0 3.445.39 4.449 1.576c.34.401.551.894.551 1.424a1 1 0 0 1-1 1");
}
</style><path class="xy8od-bor"/>`,
		"fallback": "coolicons:network-user-fill",
	});
}

export default Component;
