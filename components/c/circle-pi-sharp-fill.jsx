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
		"content": `<style>.elk8_acso {
  fill: currentColor;
  fill-rule: evenodd;
  d: path("M12 1C17.937 1 23 6.0629 23 12C23 17.937 17.937 23 12 23C6.0629 23 1 17.937 1 12C1 6.0629 6.0629 1 12 1ZM6.5 7.5L6.5 9.5L9 9.5L9 16L11 16L11 9.5L13 9.5L13 14C13 15.3808 14.1194 16.5 15.5 16.5L16 16.5L16 14.5L15.5 14.5C15.2238 14.5 15 14.2762 15 14L15 9.5L17.5 9.5L17.5 7.5L6.5 7.5Z");
}
</style><path clip-rule="evenodd" class="elk8_acso"/>`,
		"fallback": "keyline-icons:circle-pi-sharp-fill",
	});
}

export default Component;
