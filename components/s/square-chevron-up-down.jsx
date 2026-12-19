import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/yk54y_aqz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="yk54y_aqz"/>`,
		"fallback": "qingicon:square-chevron-up-down",
	});
}

export default Component;
