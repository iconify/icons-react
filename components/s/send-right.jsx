import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/x_-24-blf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="x_-24-blf"/>`,
		"fallback": "qingicon:send-right",
	});
}

export default Component;
