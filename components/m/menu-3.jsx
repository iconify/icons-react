import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/au5p2-b1e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="au5p2-b1e"/>`,
		"fallback": "qingicon:menu-3",
	});
}

export default Component;
