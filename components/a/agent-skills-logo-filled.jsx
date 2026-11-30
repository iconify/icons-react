import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/ubsh4qbgk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ubsh4qbgk"/>`,
		"fallback": "kineticons:agent-skills-logo-filled",
	});
}

export default Component;
