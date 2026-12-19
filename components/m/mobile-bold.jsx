import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/py7rm31xm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="py7rm31xm"/>`,
		"fallback": "fmicon:mobile-bold",
	});
}

export default Component;
