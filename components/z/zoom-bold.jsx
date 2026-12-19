import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/pp6_pqf-o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="pp6_pqf-o"/>`,
		"fallback": "fmicon:zoom-bold",
	});
}

export default Component;
