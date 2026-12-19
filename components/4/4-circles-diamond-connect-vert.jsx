import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/yd1i3jb6u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="yd1i3jb6u"/>`,
		"fallback": "qingicon:4-circles-diamond-connect-vert",
	});
}

export default Component;
