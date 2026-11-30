import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zqp6qkbug.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="zqp6qkbug"/>`,
		"fallback": "kineticons:coderabbit-logo",
	});
}

export default Component;
