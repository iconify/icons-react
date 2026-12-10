import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":20,"height":20};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.dv2d4nfdu {
  fill: currentColor;
  d: path("M17 14.5a2.5 2.5 0 0 1-2.5 2.5h-9A2.5 2.5 0 0 1 3 14.5V7h14zM10.5 12a.5.5 0 0 0 0 1h3a.5.5 0 0 0 0-1zm-4-2a.5.5 0 0 0 0 1h5a.5.5 0 0 0 0-1zm8-7A2.5 2.5 0 0 1 17 5.5V6H3v-.5A2.5 2.5 0 0 1 5.5 3z");
}
</style><path class="dv2d4nfdu"/>`,
		"fallback": "fluent:calendar-schedule-20-filled",
	});
}

export default Component;
