import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sh0w8cxnh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="sh0w8cxnh"/>`,
		"fallback": "qingicon:table-display-settings",
	});
}

export default Component;
