import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/p_b1mnbri.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="p_b1mnbri"/>`,
		"fallback": "qingicon:collapse-chevrons-line-horiz",
	});
}

export default Component;
