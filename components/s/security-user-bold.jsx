import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hjfb2kbwu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="hjfb2kbwu"/>`,
		"fallback": "fmicon:security-user-bold",
	});
}

export default Component;
