import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tsl872qbb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="tsl872qbb"/>`,
		"fallback": "fmicon:line-arrow-right-bold",
	});
}

export default Component;
