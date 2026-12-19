import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/ghk0jubca.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ghk0jubca"/>`,
		"fallback": "qingicon:divider-simple-horiz",
	});
}

export default Component;
