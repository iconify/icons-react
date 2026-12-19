import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/yvy3_0t4i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="yvy3_0t4i"/>`,
		"fallback": "qingicon:emoji-sweat",
	});
}

export default Component;
