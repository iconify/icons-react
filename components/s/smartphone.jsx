import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dskkmh8te.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="dskkmh8te"/>`,
		"fallback": "qingicon:smartphone",
	});
}

export default Component;
