import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hxc4q7bba.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="hxc4q7bba"/>`,
		"fallback": "kineticons:neon-logo-filled",
	});
}

export default Component;
