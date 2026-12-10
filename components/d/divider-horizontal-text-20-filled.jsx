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
		"content": `<style>.ia81dl1-b {
  fill: currentColor;
  d: path("M13.25 16a.75.75 0 0 1 0 1.5h-6.5a.75.75 0 0 1 0-1.5zm0-3.5a.75.75 0 0 1 0 1.5h-6.5a.75.75 0 0 1 0-1.5zm3-3.5a.75.75 0 0 1 0 1.5H3.75a.75.75 0 0 1 0-1.5zm-3-3.5a.75.75 0 0 1 0 1.5h-6.5a.75.75 0 0 1 0-1.5zm0-3.5a.75.75 0 0 1 0 1.5h-6.5a.75.75 0 0 1 0-1.5z");
}
</style><path class="ia81dl1-b"/>`,
		"fallback": "fluent:divider-horizontal-text-20-filled",
	});
}

export default Component;
