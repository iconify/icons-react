import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/alubmebhz.css';
import '../../css/c/c2g5y3ddi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="alubmebhz"/><path class="c2g5y3ddi"/>`,
		"fallback": "pikaicons:delete-dustbin-01-duo-stroke",
	});
}

export default Component;
