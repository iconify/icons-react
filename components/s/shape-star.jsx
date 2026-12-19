import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/qrn0-i1hz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="qrn0-i1hz"/>`,
		"fallback": "qingicon:shape-star",
	});
}

export default Component;
