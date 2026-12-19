import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/pfx5fbboh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="pfx5fbboh"/>`,
		"fallback": "qingicon:3-circles-connect-4",
	});
}

export default Component;
