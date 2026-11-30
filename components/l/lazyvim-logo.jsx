import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/c679m8bqh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="c679m8bqh"/>`,
		"fallback": "kineticons:lazyvim-logo",
	});
}

export default Component;
