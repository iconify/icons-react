import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/futh3r-ac.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="futh3r-ac"/>`,
		"fallback": "qingicon:dashboard-6",
	});
}

export default Component;
