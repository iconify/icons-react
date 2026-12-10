import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.hm86ojs_z {
  fill: currentColor;
  d: path("M11.25 13a.75.75 0 0 1 0 1.5h-6.5a.75.75 0 0 1 0-1.5zm0-3a.75.75 0 0 1 0 1.5h-6.5a.75.75 0 0 1 0-1.5zm2-3a.75.75 0 0 1 0 1.5H2.75a.75.75 0 0 1 0-1.5zm-2-3a.75.75 0 0 1 0 1.5h-6.5a.75.75 0 0 1 0-1.5zm0-3a.75.75 0 0 1 0 1.5h-6.5a.75.75 0 0 1 0-1.5z");
}
</style><path class="hm86ojs_z"/>`,
		"fallback": "fluent:divider-horizontal-text-16-filled",
	});
}

export default Component;
