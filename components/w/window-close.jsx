import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/ve29erbmz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ve29erbmz"/>`,
		"fallback": "qingicon:window-close",
	});
}

export default Component;
