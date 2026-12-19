import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ie_-wsb6h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ie_-wsb6h"/>`,
		"fallback": "qingicon:message-circle-code",
	});
}

export default Component;
