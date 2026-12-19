import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/kh4t9befo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="kh4t9befo"/>`,
		"fallback": "qingicon:message-square-question",
	});
}

export default Component;
