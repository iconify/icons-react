import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/pxnrkz-9z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="pxnrkz-9z"/>`,
		"fallback": "qingicon:2-circles-diagonal",
	});
}

export default Component;
