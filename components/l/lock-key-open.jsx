import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/ry6xbtbqr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ry6xbtbqr"/>`,
		"fallback": "qingicon:lock-key-open",
	});
}

export default Component;
