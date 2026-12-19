import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cpbi01bac.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="cpbi01bac"/>`,
		"fallback": "qingicon:message-circle-close",
	});
}

export default Component;
