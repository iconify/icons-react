import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/okde5nb7b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="okde5nb7b"/>`,
		"fallback": "kineticons:octoprint-logo",
	});
}

export default Component;
