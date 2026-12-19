import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/qrq4sxbss.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="qrq4sxbss"/>`,
		"fallback": "qingicon:arrow-double-left-right",
	});
}

export default Component;
