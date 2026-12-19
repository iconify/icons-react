import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/fei0_xwgo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="fei0_xwgo"/>`,
		"fallback": "qingicon:dashboard",
	});
}

export default Component;
