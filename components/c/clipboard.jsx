import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dgz54-2jm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="dgz54-2jm"/>`,
		"fallback": "qingicon:clipboard",
	});
}

export default Component;
