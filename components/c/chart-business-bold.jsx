import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/ni3bv5bwz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ni3bv5bwz"/>`,
		"fallback": "fmicon:chart-business-bold",
	});
}

export default Component;
