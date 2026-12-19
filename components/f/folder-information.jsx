import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jggmz7b7l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="jggmz7b7l"/>`,
		"fallback": "qingicon:folder-information",
	});
}

export default Component;
