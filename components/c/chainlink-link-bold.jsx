import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j_o-u1-ih.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="j_o-u1-ih"/>`,
		"fallback": "fmicon:chainlink-link-bold",
	});
}

export default Component;
