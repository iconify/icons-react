import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/co4q2txgx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="co4q2txgx"/>`,
		"fallback": "qingicon:align-vert-space-around",
	});
}

export default Component;
