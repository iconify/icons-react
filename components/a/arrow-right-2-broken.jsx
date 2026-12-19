import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/id75_sbvt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="id75_sbvt"/>`,
		"fallback": "fmicon:arrow-right-2-broken",
	});
}

export default Component;
