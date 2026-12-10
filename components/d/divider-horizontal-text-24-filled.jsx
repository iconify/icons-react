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
		"content": `<style>.njiiqpmtg {
  fill: currentColor;
  d: path("M16.5 19a1 1 0 1 1 0 2h-9a1 1 0 1 1 0-2zm0-4a1 1 0 1 1 0 2h-9a1 1 0 1 1 0-2zm3.5-4a1 1 0 1 1 0 2H4a1 1 0 1 1 0-2zm-3.5-4a1 1 0 1 1 0 2h-9a1 1 0 0 1 0-2zm0-4a1 1 0 1 1 0 2h-9a1 1 0 0 1 0-2z");
}
</style><path class="njiiqpmtg"/>`,
		"fallback": "fluent:divider-horizontal-text-24-filled",
	});
}

export default Component;
