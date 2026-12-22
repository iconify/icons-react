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
		"content": `<style>.gyg76cbzf {
  fill: currentColor;
  d: path("M13.686 22H6a3 3 0 0 1-3-3v-8.092c0-.865.374-1.689 1.024-2.258l6-5.251a3.004 3.004 0 0 1 3.951 0l6.001 5.25c.415.361.722.83.885 1.355a1.003 1.003 0 0 1-1.271 1.249a5 5 0 0 0-6.2 2.797a4.8 4.8 0 0 0-.39 1.884v.024c-.011.395.06.788.208 1.154l1.406 3.517A.998.998 0 0 1 13.686 22M15 16a3 3 0 1 1 3 3a1 1 0 0 1 0-2a1.001 1.001 0 0 0 .707-1.707a1 1 0 0 0-1.094-.215A.99.99 0 0 0 17 16a1 1 0 0 1-2 0m3 4h.01a1 1 0 0 1 0 2H18a1 1 0 0 1 0-2");
}
</style><path class="gyg76cbzf"/>`,
		"fallback": "coolicons:house-help-corner-fill",
	});
}

export default Component;
