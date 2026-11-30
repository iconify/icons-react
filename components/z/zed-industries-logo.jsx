import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/oy2okjb8i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="oy2okjb8i"/>`,
		"fallback": "kineticons:zed-industries-logo",
	});
}

export default Component;
