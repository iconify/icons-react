import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/me8s-7v1w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="me8s-7v1w"/>`,
		"fallback": "qingicon:circle-arrow-in-down-right",
	});
}

export default Component;
