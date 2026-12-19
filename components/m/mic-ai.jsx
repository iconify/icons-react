import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tvtx2iehh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="tvtx2iehh"/>`,
		"fallback": "qingicon:mic-ai",
	});
}

export default Component;
