import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/ps5q7eb4l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ps5q7eb4l"/>`,
		"fallback": "qingicon:server-plus",
	});
}

export default Component;
