import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/l67x8vued.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="l67x8vued"/>`,
		"fallback": "qingicon:message-circle-smile",
	});
}

export default Component;
