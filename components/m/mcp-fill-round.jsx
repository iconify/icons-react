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
		"content": `<style>.f-a3abcpl {
  fill: currentColor;
  d: path("m2.578 11.243l8.061-8.061a3.998 3.998 0 0 1 6.82 3.079a4 4 0 0 1 3.079 6.82l-6.081 6.081l1.131 1.132a1 1 0 0 1-1.414 1.414l-1.131-1.13a2.003 2.003 0 0 1 0-2.83l6.081-6.081a2 2 0 1 0-2.829-2.828l-6.222 6.222a.999.999 0 1 1-1.414-1.414l6.222-6.222a2 2 0 0 0-2.828-2.829l-8.061 8.061a.999.999 0 1 1-1.414-1.414m15.839-.283l-6.223 6.222a4 4 0 0 1-5.656 0a4 4 0 0 1 0-5.656l6.222-6.223a1 1 0 1 1 1.414 1.414L7.952 12.94a2 2 0 1 0 2.828 2.828l6.223-6.222a.999.999 0 1 1 1.414 1.414");
}
</style><path class="f-a3abcpl"/>`,
		"fallback": "coolicons:mcp-fill-round",
	});
}

export default Component;
