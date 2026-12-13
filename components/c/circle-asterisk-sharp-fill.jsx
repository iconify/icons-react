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
		"content": `<style>.gdbxu-bth {
  fill: currentColor;
  fill-rule: evenodd;
  d: path("M12 1C17.937 1 23 6.0629 23 12C23 17.937 17.937 23 12 23C6.0629 23 1 17.937 1 12C1 6.0629 6.0629 1 12 1ZM11 6L11 10L8.19922 7.90039L7 9.5L10.333 12L7 14.5L8.19922 16.0996L11 13.999L11 18L13 18L13 13.999L15.7998 16.0996L17 14.5L13.666 12L17 9.5L15.7998 7.90039L13 10L13 6L11 6Z");
}
</style><path clip-rule="evenodd" class="gdbxu-bth"/>`,
		"fallback": "keyline-icons:circle-asterisk-sharp-fill",
	});
}

export default Component;
