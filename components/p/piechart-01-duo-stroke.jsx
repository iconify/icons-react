import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/ccfpb9btq.css';
import '../../css/y/yismn31ky.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ccfpb9btq"/><path class="yismn31ky"/>`,
		"fallback": "pikaicons:piechart-01-duo-stroke",
	});
}

export default Component;
