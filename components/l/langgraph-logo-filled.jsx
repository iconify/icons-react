import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/ogu3y7a1k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ogu3y7a1k"/>`,
		"fallback": "kineticons:langgraph-logo-filled",
	});
}

export default Component;
