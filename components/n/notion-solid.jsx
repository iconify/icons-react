import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/u2-gl4rjm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="u2-gl4rjm"/>`,
		"fallback": "iconaut:notion-solid",
	});
}

export default Component;
