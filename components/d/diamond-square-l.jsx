import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/ylumm9bma.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ylumm9bma"/>`,
		"fallback": "qingicon:diamond-square-l",
	});
}

export default Component;
