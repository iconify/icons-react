import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vs9_qpglf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="vs9_qpglf"/>`,
		"fallback": "fmicon:discount-circle-bold",
	});
}

export default Component;
