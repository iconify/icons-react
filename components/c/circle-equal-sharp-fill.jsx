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
		"content": `<style>.jspnekz8g {
  fill: currentColor;
  fill-rule: evenodd;
  d: path("M12 1C17.937 1 23 6.0629 23 12C23 17.937 17.937 23 12 23C6.0629 23 1 17.937 1 12C1 6.0629 6.0629 1 12 1ZM7 13.5L7 15.5L17 15.5L17 13.5L7 13.5ZM7 8.5L7 10.5L17 10.5L17 8.5L7 8.5Z");
}
</style><path clip-rule="evenodd" class="jspnekz8g"/>`,
		"fallback": "keyline-icons:circle-equal-sharp-fill",
	});
}

export default Component;
