import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/qwe8xcb9s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="qwe8xcb9s"/>`,
		"fallback": "qingicon:message-circle-text",
	});
}

export default Component;
