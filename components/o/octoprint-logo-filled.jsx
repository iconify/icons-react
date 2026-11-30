import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/bf5ixu70v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="bf5ixu70v"/>`,
		"fallback": "kineticons:octoprint-logo-filled",
	});
}

export default Component;
