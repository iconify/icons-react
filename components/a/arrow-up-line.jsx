import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/qlny77bev.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="qlny77bev"/>`,
		"fallback": "qingicon:arrow-up-line",
	});
}

export default Component;
