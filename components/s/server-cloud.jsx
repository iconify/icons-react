import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/p2yc8ibcm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="p2yc8ibcm"/>`,
		"fallback": "qingicon:server-cloud",
	});
}

export default Component;
