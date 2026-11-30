import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/lan1ay_zu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="lan1ay_zu"/>`,
		"fallback": "kineticons:letter-z",
	});
}

export default Component;
