import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/qjz3a5bqb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="qjz3a5bqb"/>`,
		"fallback": "qingicon:uikit-button",
	});
}

export default Component;
