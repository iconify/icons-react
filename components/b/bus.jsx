import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/fij_1cb0z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="fij_1cb0z"/>`,
		"fallback": "qingicon:bus",
	});
}

export default Component;
