import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nl3kz9h-i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="nl3kz9h-i"/>`,
		"fallback": "qingicon:message-square-compass",
	});
}

export default Component;
