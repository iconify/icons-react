import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/ydy4gfe1k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ydy4gfe1k"/>`,
		"fallback": "qingicon:apps-circle-arrow-down-right",
	});
}

export default Component;
