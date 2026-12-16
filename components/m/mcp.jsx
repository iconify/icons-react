import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vsblbvdwu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="vsblbvdwu"/>`,
		"fallback": "meteor-icons:mcp",
	});
}

export default Component;
