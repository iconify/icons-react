import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/ouv8o1fdd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ouv8o1fdd"/>`,
		"fallback": "kineticons:longhorn-logo",
	});
}

export default Component;
