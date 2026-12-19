import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/c99l1jf0o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="c99l1jf0o"/>`,
		"fallback": "qingicon:square-arrow-out-down-right-s",
	});
}

export default Component;
