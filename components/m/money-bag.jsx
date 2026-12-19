import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/juy6a5b5o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="juy6a5b5o"/>`,
		"fallback": "qingicon:money-bag",
	});
}

export default Component;
