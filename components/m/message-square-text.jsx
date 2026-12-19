import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/kqsjxu33x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="kqsjxu33x"/>`,
		"fallback": "qingicon:message-square-text",
	});
}

export default Component;
