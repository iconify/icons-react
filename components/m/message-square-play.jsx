import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/yj1a4xb6r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="yj1a4xb6r"/>`,
		"fallback": "qingicon:message-square-play",
	});
}

export default Component;
