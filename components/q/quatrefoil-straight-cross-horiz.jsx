import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vtwrtdbsf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="vtwrtdbsf"/>`,
		"fallback": "qingicon:quatrefoil-straight-cross-horiz",
	});
}

export default Component;
