import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":12,"height":12};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.ya7jzf4xk {
  fill: currentColor;
  d: path("M5.146 5.146a.5.5 0 0 1 .708 0L9 8.293V6.5a.5.5 0 0 1 1 0v3a.5.5 0 0 1-.5.5h-3a.5.5 0 0 1 0-1h1.793L5.146 5.854a.5.5 0 0 1 0-.708M8.5 2a.5.5 0 0 1 0 1H4a1 1 0 0 0-1 1v4.5a.5.5 0 0 1-1 0V4a2 2 0 0 1 2-2z");
}
</style><path class="ya7jzf4xk"/>`,
		"fallback": "fluent:open-dialog-12-regular",
	});
}

export default Component;
