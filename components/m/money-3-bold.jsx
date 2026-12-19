import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/l54w2iqcr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="l54w2iqcr"/>`,
		"fallback": "fmicon:money-3-bold",
	});
}

export default Component;
