import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zed78xcev.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="zed78xcev"/>`,
		"fallback": "fmicon:javascript-bold",
	});
}

export default Component;
