import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zmkx95ijs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="zmkx95ijs"/>`,
		"fallback": "qingicon:moon-waning-gibbous",
	});
}

export default Component;
