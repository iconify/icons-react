import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xvosir0lj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="xvosir0lj"/>`,
		"fallback": "fmicon:send-sqaure-2-bold",
	});
}

export default Component;
