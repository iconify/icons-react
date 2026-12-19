import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/e_rkp2w5o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="e_rkp2w5o"/>`,
		"fallback": "fmicon:arrange-square-2-bold",
	});
}

export default Component;
