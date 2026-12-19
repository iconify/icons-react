import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/te0hbo6wl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="te0hbo6wl"/>`,
		"fallback": "fmicon:forward-square-bold",
	});
}

export default Component;
