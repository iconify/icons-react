import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d-s07u6gn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="d-s07u6gn"/>`,
		"fallback": "qingicon:message-circle-compass",
	});
}

export default Component;
