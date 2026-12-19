import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/yxys5hyso.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="yxys5hyso"/>`,
		"fallback": "fmicon:message-search-bold",
	});
}

export default Component;
