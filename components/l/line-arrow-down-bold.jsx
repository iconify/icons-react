import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/pyo4371yl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="pyo4371yl"/>`,
		"fallback": "fmicon:line-arrow-down-bold",
	});
}

export default Component;
