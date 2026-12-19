import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nhn5hubnp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="nhn5hubnp"/>`,
		"fallback": "qingicon:message-circle-ai-2",
	});
}

export default Component;
