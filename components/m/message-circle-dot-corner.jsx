import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/oyt24fm3h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="oyt24fm3h"/>`,
		"fallback": "qingicon:message-circle-dot-corner",
	});
}

export default Component;
