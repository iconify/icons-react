import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/ukns0zb0h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ukns0zb0h"/>`,
		"fallback": "hugeicons:view-sidebar-left",
	});
}

export default Component;
