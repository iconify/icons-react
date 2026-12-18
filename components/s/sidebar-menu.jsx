import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/t9k388b7s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="t9k388b7s"/>`,
		"fallback": "pikaicons:sidebar-menu",
	});
}

export default Component;
