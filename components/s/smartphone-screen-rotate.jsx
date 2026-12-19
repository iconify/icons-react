import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jle-wtkms.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="jle-wtkms"/>`,
		"fallback": "qingicon:smartphone-screen-rotate",
	});
}

export default Component;
