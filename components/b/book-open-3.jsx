import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/q7u_dpbzx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="q7u_dpbzx"/>`,
		"fallback": "qingicon:book-open-3",
	});
}

export default Component;
