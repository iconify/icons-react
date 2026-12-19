import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tail43vjf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="tail43vjf"/>`,
		"fallback": "qingicon:3-circles-connect-2",
	});
}

export default Component;
