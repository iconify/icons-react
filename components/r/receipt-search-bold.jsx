import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/qkchxm2_z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="qkchxm2_z"/>`,
		"fallback": "fmicon:receipt-search-bold",
	});
}

export default Component;
