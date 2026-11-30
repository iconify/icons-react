import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/oz0221b_o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="oz0221b_o"/>`,
		"fallback": "kineticons:uptime-kuma-logo-filled",
	});
}

export default Component;
