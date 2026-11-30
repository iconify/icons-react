import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/f8v9_6pct.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="f8v9_6pct"/>`,
		"fallback": "kineticons:capacitor-logo-filled",
	});
}

export default Component;
