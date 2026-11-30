import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/qtalg7bbc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="qtalg7bbc"/>`,
		"fallback": "kineticons:astral-logo-filled",
	});
}

export default Component;
