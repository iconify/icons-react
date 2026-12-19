import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/qv4jbhb1v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="qv4jbhb1v"/>`,
		"fallback": "qingicon:square-chevron-double-left",
	});
}

export default Component;
