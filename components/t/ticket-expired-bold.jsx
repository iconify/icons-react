import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/v4zqps91p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="v4zqps91p"/>`,
		"fallback": "fmicon:ticket-expired-bold",
	});
}

export default Component;
