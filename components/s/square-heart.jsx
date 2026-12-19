import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/p1r7vopik.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="p1r7vopik"/>`,
		"fallback": "qingicon:square-heart",
	});
}

export default Component;
