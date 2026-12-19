import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/a__oo-b_z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="a__oo-b_z"/>`,
		"fallback": "qingicon:wifi-medium",
	});
}

export default Component;
