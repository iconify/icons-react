import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/my8clyb3q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="my8clyb3q"/>`,
		"fallback": "fmicon:undo-bold",
	});
}

export default Component;
