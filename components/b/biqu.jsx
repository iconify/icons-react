import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/m8z1tlbnv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="m8z1tlbnv"/>`,
		"fallback": "cbi:biqu",
	});
}

export default Component;
