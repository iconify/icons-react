import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/r9o9_6bhh.css';
import '../../css/d/didmv4rqr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="r9o9_6bhh"/><path class="didmv4rqr"/>`,
		"fallback": "pikaicons:camera-duo-stroke",
	});
}

export default Component;
