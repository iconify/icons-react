import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/g_7wwcnty.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="g_7wwcnty"/>`,
		"fallback": "qingicon:circle-arrow-right-corner",
	});
}

export default Component;
