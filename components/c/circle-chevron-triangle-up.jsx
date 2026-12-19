import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hc2xk08sw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="hc2xk08sw"/>`,
		"fallback": "qingicon:circle-chevron-triangle-up",
	});
}

export default Component;
