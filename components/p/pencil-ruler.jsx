import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/ca0-3xbct.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ca0-3xbct"/>`,
		"fallback": "qingicon:pencil-ruler",
	});
}

export default Component;
