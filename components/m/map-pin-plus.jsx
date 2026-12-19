import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/l-a72e5ej.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="l-a72e5ej"/>`,
		"fallback": "qingicon:map-pin-plus",
	});
}

export default Component;
