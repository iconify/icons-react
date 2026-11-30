import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cp7atgb7e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="cp7atgb7e"/>`,
		"fallback": "kineticons:ghostty-logo-filled",
	});
}

export default Component;
