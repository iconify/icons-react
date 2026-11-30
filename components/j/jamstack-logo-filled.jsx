import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xdkpg3wgy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="xdkpg3wgy"/>`,
		"fallback": "kineticons:jamstack-logo-filled",
	});
}

export default Component;
