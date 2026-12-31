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
		"content": `<style>.wqc50k2fc {
  fill: currentColor;
  d: path("M3.414 4h17.172l-6 6H9.414Zm10.113 8a5.97 5.97 0 0 1 3.856-1.969L22 5.414v5.383a1 1 0 0 1-1.5.866a5.012 5.012 0 0 0-7.224 2.681c-.056.16-.152.302-.278.415A3 3 0 0 0 12 17v2a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V5.414l6.293 6.293A1 1 0 0 0 9 12ZM22 17v4a1 1 0 0 1-1 1h-6a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1a3 3 0 1 1 6 0a1 1 0 0 1 1 1m-3-1a1 1 0 0 0-2 0Zm-3 2v2h4v-2Z");
}
</style><path class="wqc50k2fc"/>`,
		"fallback": "coolicons:mail-lock-corner-fill-sharp",
	});
}

export default Component;
