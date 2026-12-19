import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/t0cpaxbnr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="t0cpaxbnr"/>`,
		"fallback": "fmicon:maximize-bold",
	});
}

export default Component;
