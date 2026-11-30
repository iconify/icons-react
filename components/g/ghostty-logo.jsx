import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/yecn97wti.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="yecn97wti"/>`,
		"fallback": "kineticons:ghostty-logo",
	});
}

export default Component;
