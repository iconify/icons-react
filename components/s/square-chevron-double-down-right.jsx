import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nfzabeb-m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="nfzabeb-m"/>`,
		"fallback": "qingicon:square-chevron-double-down-right",
	});
}

export default Component;
