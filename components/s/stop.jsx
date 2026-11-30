import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/flr-1g6_m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="flr-1g6_m"/>`,
		"fallback": "kineticons:stop",
	});
}

export default Component;
