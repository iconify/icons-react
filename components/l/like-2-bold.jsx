import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/qgaupgo4s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="qgaupgo4s"/>`,
		"fallback": "fmicon:like-2-bold",
	});
}

export default Component;
