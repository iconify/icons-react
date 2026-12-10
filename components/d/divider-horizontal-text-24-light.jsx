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
		"content": `<style>.bhej8qk_h {
  fill: currentColor;
  d: path("M16.5 19a.5.5 0 0 1 0 1h-9a.5.5 0 0 1 0-1zm0-4a.5.5 0 0 1 0 1h-9a.5.5 0 0 1 0-1zm4-4a.5.5 0 0 1 0 1h-17a.5.5 0 0 1 0-1zm-4-4a.5.5 0 0 1 0 1h-9a.5.5 0 0 1 0-1zm0-4a.5.5 0 0 1 0 1h-9a.5.5 0 0 1 0-1z");
}
</style><path class="bhej8qk_h"/>`,
		"fallback": "fluent:divider-horizontal-text-24-light",
	});
}

export default Component;
