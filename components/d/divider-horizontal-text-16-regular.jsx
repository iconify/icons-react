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
		"content": `<style>.ju26p-ytw {
  fill: currentColor;
  d: path("M11.5 12a.5.5 0 0 1 0 1h-7a.5.5 0 0 1 0-1zm0-2.5a.5.5 0 0 1 0 1h-7a.5.5 0 0 1 0-1zm3-2.5a.5.5 0 0 1 0 1h-13a.5.5 0 0 1 0-1zm-3-2.5a.5.5 0 0 1 0 1h-7a.5.5 0 0 1 0-1zm0-2.5a.5.5 0 0 1 0 1h-7a.5.5 0 0 1 0-1z");
}
</style><path class="ju26p-ytw"/>`,
		"fallback": "fluent:divider-horizontal-text-16-regular",
	});
}

export default Component;
