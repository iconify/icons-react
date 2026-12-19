import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jgjkbob3r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="jgjkbob3r"/>`,
		"fallback": "qingicon:layout-right-bar-2",
	});
}

export default Component;
