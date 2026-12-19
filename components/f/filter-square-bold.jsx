import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/f_8ffsfih.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="f_8ffsfih"/>`,
		"fallback": "fmicon:filter-square-bold",
	});
}

export default Component;
