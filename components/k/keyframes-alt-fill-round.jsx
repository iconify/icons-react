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
		"content": `<style>.cyd-2tbtl {
  fill: currentColor;
  d: path("M15.707 10.293a2.414 2.414 0 0 1 0 3.414l-3 3a.999.999 0 1 1-1.414-1.414l3-3a.414.414 0 0 0 0-.586l-3-3a.999.999 0 1 1 1.414-1.414Zm6 0a2.414 2.414 0 0 1 0 3.414l-3 3a.999.999 0 1 1-1.414-1.414l3-3a.414.414 0 0 0 0-.586l-3-3a1 1 0 0 1 1.414-1.414Zm-13-1l1 1a2.414 2.414 0 0 1 0 3.414l-2 2a2.414 2.414 0 0 1-3.414 0l-2-2a2.414 2.414 0 0 1 0-3.414l2-2a2.414 2.414 0 0 1 3.414 0Z");
}
</style><path class="cyd-2tbtl"/>`,
		"fallback": "coolicons:keyframes-alt-fill-round",
	});
}

export default Component;
