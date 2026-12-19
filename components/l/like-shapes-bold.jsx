import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/fd_oudbra.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="fd_oudbra"/>`,
		"fallback": "fmicon:like-shapes-bold",
	});
}

export default Component;
