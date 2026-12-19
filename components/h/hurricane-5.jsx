import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/w949j1bya.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="w949j1bya"/>`,
		"fallback": "qingicon:hurricane-5",
	});
}

export default Component;
