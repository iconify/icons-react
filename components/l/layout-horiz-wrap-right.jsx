import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/v1n1o8beg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="v1n1o8beg"/>`,
		"fallback": "qingicon:layout-horiz-wrap-right",
	});
}

export default Component;
