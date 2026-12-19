import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/kg33cxb2h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="kg33cxb2h"/>`,
		"fallback": "qingicon:square-chevron-left",
	});
}

export default Component;
