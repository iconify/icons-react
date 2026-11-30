import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/lonv6mbjj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="lonv6mbjj"/>`,
		"fallback": "kineticons:anthropic-logo-filled",
	});
}

export default Component;
