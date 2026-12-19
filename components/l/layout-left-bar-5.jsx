import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j_e62y_xj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="j_e62y_xj"/>`,
		"fallback": "qingicon:layout-left-bar-5",
	});
}

export default Component;
