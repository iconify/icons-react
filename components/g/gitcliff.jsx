import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sqq9dcc3r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="sqq9dcc3r"/>`,
		"fallback": "thesvg:gitcliff",
	});
}

export default Component;
